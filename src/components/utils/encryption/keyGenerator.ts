import Aes from 'react-native-aes-crypto';

export const generateKey = async (password: string, salt: string, cost: number, length: number, algorithm: Aes.Algorithms_pbkdf2) => await Aes.pbkdf2(password, salt, cost, length, algorithm)
