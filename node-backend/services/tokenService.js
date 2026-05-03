import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import errorHandler from '../utils/errorHandler.js';

/**
 * Generate access and refresh JWT tokens for a given payload.
 * @param {object} payload - Data to embed in the token (e.g. { username, role })
 * @returns {{ accessToken: string, refreshToken: string }}
 */
export const generateTokens = (payload) => {
  const accessToken = jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

  const refreshToken = jwt.sign(payload, config.jwtRefreshSecret, {
    expiresIn: config.jwtRefreshExpiresIn,
  });

  return { accessToken, refreshToken };
};

/**
 * Verify an access token.
 * @param {string} token
 * @returns {object} decoded payload
 * @throws {InvalidTokenError | UnauthorizedError}
 */
export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new errorHandler.UnauthorizedError('Access token expired');
    }
    throw new errorHandler.InvalidTokenError('access');
  }
};

/**
 * Verify a refresh token.
 * @param {string} token
 * @returns {object} decoded payload
 * @throws {InvalidTokenError | UnauthorizedError}
 */
export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, config.jwtRefreshSecret);
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new errorHandler.UnauthorizedError('Refresh token expired');
    }
    throw new errorHandler.InvalidTokenError('refresh');
  }
};

export default { generateTokens, verifyAccessToken, verifyRefreshToken };
