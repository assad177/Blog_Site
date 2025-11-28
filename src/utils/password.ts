import * as bcrypt from 'bcryptjs';
export const hashpassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 10);
};


export const comparePassword = async (
  password: string,
  hashpassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashpassword);
};
