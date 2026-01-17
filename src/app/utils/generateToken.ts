import jwt, { Secret, SignOptions } from "jsonwebtoken";
import config from "../config";

interface IAccessTokenPayload {
  userId: string;
  email: string;
  role: string;
}

interface IResetTokenPayload {
  userId: string;
  purpose: "PASSWORD_RESET";
}

export const generateAccessToken = (payload: IAccessTokenPayload): string => {
  return jwt.sign(
    payload,
    config.jwt.access_secret as Secret,
    {
      expiresIn: config.jwt.access_expires_in,
    } as SignOptions
  );
};

export const generateResetToken = (payload: { userId: string }): string => {
  return jwt.sign(
    { ...payload, purpose: "PASSWORD_RESET" } as IResetTokenPayload,
    config.jwt.access_secret as Secret,
    { expiresIn: "15m" } // short-lived!
  );
};

export const verifyAccessToken = (token: string): IAccessTokenPayload => {
  return jwt.verify(
    token,
    config.jwt.access_secret as Secret
  ) as IAccessTokenPayload;
};

export const verifyResetToken = (token: string): IResetTokenPayload => {
  return jwt.verify(
    token,
    config.jwt.access_secret as Secret
  ) as IResetTokenPayload;
};
