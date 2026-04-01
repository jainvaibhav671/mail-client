import getEnvVar from "./env";

type StringOrObject = string | Object;

export const log = (message: StringOrObject, ...rest: StringOrObject[]) => {
  console.log(message, ...rest);
};

export const getCookieDomain = () => {
  return getEnvVar().cookie_domain;
};

export const isDev = () => {
  return getEnvVar().env === "development";
};
