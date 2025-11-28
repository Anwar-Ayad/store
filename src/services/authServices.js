import prisma from "../config/prisma.js";
import { hashToken } from "../utils/hashToken.js";

// used when we create a refresh token.
// a refresh token is valid for 30 days
// that means that if a user is inactive for more than 30 days, he will be required to log in again
const addRefreshTokenToWhitelist = ({ refreshToken, userId }) => {
  return prisma.refreshToken.create({
    data: {
      hashedToken: hashToken(refreshToken),
      userId,
      expireAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
    },
  });
};

const findRefreshToken = (token) => {
  return prisma.refreshToken.findUnique({
    where: {
      hashedToken: hashToken(token),
    },
  });
};

// soft delete tokens after usage.
const deleteRefreshTokenById = (id) => {
  return prisma.refreshToken.update({
    where: { id },
    data: { revoked: true },
  });
};

const revokeTokens = (userId) => {
  return prisma.refreshToken.updateMany({
    where: { userId },
    data: { revoked: true },
  });
};

export {
  addRefreshTokenToWhitelist,
  findRefreshToken,
  deleteRefreshTokenById,
  revokeTokens,
};
