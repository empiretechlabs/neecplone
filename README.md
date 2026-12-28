# Neecplone — Cash App UI study

An unofficial React Native and Expo SDK 58 recreation of the [Cash App UI Clone community design](https://www.figma.com/design/4mN2rw9sRvqWTbhX4Zwv8l/Cash-App-UI-Clone--FREE-Fintech-Design-Inspiration--Community-?node-id=0-1). It is not associated with Cash App, Block, or the featured merchants. No real authentication, payments, trades, ID scans, biometrics, tax filing, or remote persistence are implemented.

```sh
npm ci
npm run web       # web preview with Metro
npm run ios       # iOS simulator (macOS)
npm run android   # Android emulator
npm run verify    # type check, ledger tests, production web export
```

The preview opens with the splash screen and demo sign-in. Choose a sample email or phone, tap Next, and use demo code `123456` to open the Money dashboard. Choose Create a demo profile instead to see the name, $Cashtag, and ZIP steps after the code. Activity includes fictional demo history with a net starting balance of zero. Your Account → Sign Out or reloading resets the session to these examples.

The supplied Figma mockups are flattened images. DesignArtwork displays individual artwork regions from local image fills, not whole screens. Text, navigation, and forms use native components. The device supplies OS indicators and keyboard.
