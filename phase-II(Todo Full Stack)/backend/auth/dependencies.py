# """Authentication dependencies for JWT verification with Better Auth integration."""

# import httpx
# import jwt
# from typing import Optional, Dict, Any
# from fastapi import Depends, HTTPException, status
# from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# from core.config import settings


# # HTTP Bearer token security scheme
# security = HTTPBearer(auto_error=False)


# # JWKS cache to avoid fetching on every request
# _jwks_cache: Dict[str, Any] = {}


# async def fetch_jwks() -> Dict[str, Any]:
#     """
#     Fetch JWKS from Better Auth endpoint.
    
#     Primary method for JWT verification - provides asymmetric key verification
#     with key rotation support.
    
#     Returns:
#         JWKS dictionary containing public keys
        
#     Raises:
#         HTTPException: If JWKS endpoint is unavailable
#     """
#     global _jwks_cache
    
#     # Return cached JWKS if available (could add expiry check here)
#     if _jwks_cache:
#         return _jwks_cache
    
#     # Try standard Better Auth JWKS endpoints
#     jwks_urls = [
#         f"{settings.BETTER_AUTH_URL}/.well-known/jwks.json",
#         f"{settings.BETTER_AUTH_URL}/api/auth/jwks",
#         f"{settings.BETTER_AUTH_URL}/jwks",
#     ]
    
#     for url in jwks_urls:
#         try:
#             async with httpx.AsyncClient() as client:
#                 response = await client.get(url, timeout=5.0)
#                 if response.status_code == 200:
#                     _jwks_cache = response.json()
#                     return _jwks_cache
#         except Exception:
#             continue
    
#     # If all JWKS endpoints fail, raise exception to trigger fallback
#     raise HTTPException(
#         status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
#         detail="JWKS endpoint unavailable"
#     )


# def get_public_key_from_jwks(jwks: Dict[str, Any], kid: str) -> Optional[str]:
#     """
#     Extract public key from JWKS matching the token's kid.
    
#     Args:
#         jwks: JWKS dictionary
#         kid: Key ID from JWT token header
        
#     Returns:
#         Public key string or None if not found
#     """
#     for key in jwks.get("keys", []):
#         if key.get("kid") == kid:
#             return jwt.algorithms.RSAAlgorithm.from_jwk(key)
#     return None


# async def verify_token_with_jwks(token: str) -> Dict[str, Any]:
#     """
#     Verify JWT token using JWKS (asymmetric verification with RS256).
    
#     Args:
#         token: JWT token string
        
#     Returns:
#         Decoded token payload
        
#     Raises:
#         HTTPException: If token verification fails
#     """
#     try:
#         # Get unverified header to extract kid
#         unverified_header = jwt.get_unverified_header(token)
#         kid = unverified_header.get("kid")
        
#         if not kid:
#             raise HTTPException(
#                 status_code=status.HTTP_401_UNAUTHORIZED,
#                 detail="Invalid token: missing kid",
#                 headers={"WWW-Authenticate": "Bearer"},
#             )
        
#         # Fetch JWKS and find matching key
#         jwks = await fetch_jwks()
#         public_key = get_public_key_from_jwks(jwks, kid)
        
#         if not public_key:
#             raise HTTPException(
#                 status_code=status.HTTP_401_UNAUTHORIZED,
#                 detail="Invalid token: key not found",
#                 headers={"WWW-Authenticate": "Bearer"},
#             )
        
#         # Verify token with public key
#         payload = jwt.decode(
#             token,
#             public_key,
#             algorithms=["RS256"],
#             options={"verify_exp": True}
#         )
        
#         return payload
        
#     except jwt.ExpiredSignatureError:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Token has expired",
#             headers={"WWW-Authenticate": "Bearer"},
#         )
#     except jwt.InvalidTokenError as e:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail=f"Invalid token: {str(e)}",
#             headers={"WWW-Authenticate": "Bearer"},
#         )


# async def verify_token_symmetric(token: str) -> Dict[str, Any]:
#     """
#     Verify JWT token using symmetric HS256 with BETTER_AUTH_SECRET.
    
#     Fallback method when JWKS is unavailable.
    
#     Args:
#         token: JWT token string
        
#     Returns:
#         Decoded token payload
        
#     Raises:
#         HTTPException: If token verification fails
#     """
#     try:
#         payload = jwt.decode(
#             token,
#             settings.BETTER_AUTH_SECRET,
#             algorithms=["HS256"],
#             options={"verify_exp": True}
#         )
#         return payload
        
#     except jwt.ExpiredSignatureError:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Token has expired",
#             headers={"WWW-Authenticate": "Bearer"},
#         )
#     except jwt.InvalidTokenError:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Invalid token",
#             headers={"WWW-Authenticate": "Bearer"},
#         )


# async def decode_token(token: str) -> Dict[str, Any]:
#     """
#     Unified token verification: tries JWKS first, then symmetric fallback.
    
#     Args:
#         token: JWT token string
        
#     Returns:
#         Decoded token payload with user_id in 'sub' claim
        
#     Raises:
#         HTTPException: If both verification methods fail
#     """
#     try:
#         # Primary: JWKS verification
#         return await verify_token_with_jwks(token)
#     except HTTPException as e:
#         if e.status_code == 503:
#             # JWKS unavailable, try symmetric fallback
#             try:
#                 return await verify_token_symmetric(token)
#             except HTTPException:
#                 raise
#         else:
#             # JWKS verification failed with auth error, don't fallback
#             raise


# async def get_current_user(
#     credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)
# ) -> str:
#     """
#     FastAPI dependency to extract current user from JWT token.
    
#     Usage in routes:
#         current_user_id: str = Depends(get_current_user)
    
#     Args:
#         credentials: HTTP Bearer credentials from request
        
#     Returns:
#         user_id (str) extracted from token's 'sub' claim
        
#     Raises:
#         HTTPException: 401 if no token or invalid token
#     """
#     if not credentials:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Not authenticated",
#             headers={"WWW-Authenticate": "Bearer"},
#         )
    
#     token = credentials.credentials
#     payload = await decode_token(token)
    
#     # Extract user_id from 'sub' claim (Better Auth standard)
#     user_id = payload.get("sub")
    
#     if not user_id:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Invalid token: missing sub claim",
#             headers={"WWW-Authenticate": "Bearer"},
#         )
    
#     return user_id





"""Authentication dependencies for JWT verification with Better Auth integration."""

import httpx
import jwt
from typing import Optional, Dict, Any
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from core.config import settings  # Assuming settings has BETTER_AUTH_URL and BETTER_AUTH_SECRET


security = HTTPBearer(auto_error=False)  # Bearer token scheme for Swagger "Authorize"

_jwks_cache: Dict[str, Any] = {}


async def fetch_jwks() -> Dict[str, Any]:
    """Fetch JWKS from Better Auth (primary asymmetric verification)."""
    global _jwks_cache
    if _jwks_cache:
        return _jwks_cache

    jwks_urls = [
        f"{settings.BETTER_AUTH_URL}/api/auth/jwks",          # Default Better Auth path
        f"{settings.BETTER_AUTH_URL}/.well-known/jwks.json",  # Common OAuth path
        f"{settings.BETTER_AUTH_URL}/jwks",
    ]

    for url in jwks_urls:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.get(url, timeout=5.0)
                if resp.status_code == 200:
                    _jwks_cache = resp.json()
                    return _jwks_cache
        except Exception:
            continue

    raise HTTPException(503, "JWKS endpoint unavailable - using symmetric fallback")


def get_public_key(jwks: Dict[str, Any], kid: str) -> Optional[str]:
    for key in jwks.get("keys", []):
        if key.get("kid") == kid:
            # Better Auth uses Ed25519/OKP by default, but fallback RS256 if needed
            if key["kty"] == "OKP" and key["crv"] == "Ed25519":
                return jwt.algorithms.Ed25519Algorithm.from_jwk(key)
            # Add RS256 support if configured
            elif key["kty"] == "RSA":
                return jwt.algorithms.RSAAlgorithm.from_jwk(key)
    return None


async def verify_token_with_jwks(token: str) -> Dict[str, Any]:
    try:
        header = jwt.get_unverified_header(token)
        kid = header.get("kid")
        if not kid:
            raise HTTPException(401, "Missing kid in token header")

        jwks = await fetch_jwks()
        public_key = get_public_key(jwks, kid)
        if not public_key:
            raise HTTPException(401, "Public key not found for kid")

        return jwt.decode(token, public_key, algorithms=["Ed25519", "RS256"], options={"verify_exp": True})
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.InvalidTokenError as e:
        raise HTTPException(401, f"Invalid token: {str(e)}")


async def verify_token_symmetric(token: str) -> Dict[str, Any]:
    try:
        return jwt.decode(
            token,
            settings.BETTER_AUTH_SECRET,
            algorithms=["HS256"],  # Fallback symmetric (if asymmetric fails)
            options={"verify_exp": True}
        )
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")


async def decode_token(token: str) -> Dict[str, Any]:
    try:
        return await verify_token_with_jwks(token)
    except HTTPException as e:
        if e.status_code == 503:  # JWKS down → fallback
            return await verify_token_symmetric(token)
        raise


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)
) -> str:
    if not credentials:
        raise HTTPException(401, "Not authenticated", headers={"WWW-Authenticate": "Bearer"})

    payload = await decode_token(credentials.credentials)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(401, "Missing sub claim in token")

    return user_id