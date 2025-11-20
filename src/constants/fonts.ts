export const FONTS = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  bold: 'Poppins-Bold',
  semiBold: 'Poppins-SemiBold',
  extraBold: 'Poppins-ExtraBold',
  light: 'Poppins-Light',
} as const;

export type FontFamily = keyof typeof FONTS;
