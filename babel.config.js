module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:metro-react-native-babel-preset'],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            'assets/*': './src/assets',
            'components/*': './src/components',
            'config/*': './src/config',
            'hooks/*': './src/hooks',
            'lib/*': './src/lib',
            'navigation/*': './navigation',
            'plugins/*': './src/plugins',
            'screens/*': './src/screens',
            'socket/*': './src/socket',
            'types/*': './src/types',
          },
        },
      ],
    ],
  };
};
