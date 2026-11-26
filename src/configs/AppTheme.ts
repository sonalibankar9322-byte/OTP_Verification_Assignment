import { Dimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375;
const actualWidth = Dimensions.get('window').width;
const scale = actualWidth / BASE_WIDTH;
const Ratio = PixelRatio.get();

export const getPixelSize = (layoutSize: number) => {
    return PixelRatio.getPixelSizeForLayoutSize(layoutSize);
};

export interface Theme {
    colors: {
        background: string;
        textPrimary: string;
        textSecondary: string;
        border: string;
        borderActive: string;
        buttonEnabled: string;
        buttonDisabled: string;
        buttonLabel: string;
        error: string;
    };
    fontSizes: {
        extraSmall: number;
        small: number;
        medium: number;
        large: number;
        extraLarge: number;
    };
    fontFamilies: {
        bold: string;
        medium: string;
        regular: string;
        semiBold: string;
    },
    deviceScale: number,
}

export const scaleFont = (fontSize: number) => {
    const scaleFactor = 1 + (Ratio - 1) * 0.25;
    return Math.floor(fontSize * scaleFactor);
};

export const responsiveSize = (layoutSize: number) => {
    return layoutSize * scale;
};

const AppTheme: Theme = {
    colors: {
        background: '#FFFFFF',
        textPrimary: '#111111',
        textSecondary: '#4A4A4A',
        border: '#C9C9C9',
        borderActive: '#111111',
        buttonEnabled: '#111111',
        buttonDisabled: '#8A8A8A',
        buttonLabel: '#FFFFFF',
        error: '#D32F2F',
    },
    fontSizes: {
        extraSmall: scaleFont(7),
        small: scaleFont(8),
        medium: scaleFont(9.5),
        large: scaleFont(11),
        extraLarge: scaleFont(12),
    },
    fontFamilies: {
        bold: 'Sora-SemiBold',
        medium: 'Sora-Medium',
        regular: 'Sora-Regular',
        semiBold: 'Sora-SemiBold',
    },
    deviceScale: scale,
};

export default AppTheme;