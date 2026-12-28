# Neecplone — Cash App UI study

An unofficial React Native and Expo SDK 58 recreation of the [Cash App UI Clone community design](https://www.figma.com/design/4mN2rw9sRvqWTbhX4Zwv8l/Cash-App-UI-Clone--FREE-Fintech-Design-Inspiration--Community-?node-id=0-1). It is not associated with Cash App, Block, or the featured merchants. No real authentication, payments, trades, ID scans, biometrics, tax filing, or remote persistence are implemented.

```sh
npm ci
npm run web       # web preview with Metro
npm run ios       # iOS simulator (macOS)
npm run android   # Android emulator
npm run verify    # type check, ledger tests, production web export
```

The preview opens on Money. Add simulated cash, try the Cash Card settings, enter an amount to simulate requests and payments, or browse Discover, Stocks, and Activity. Start the sample onboarding flow from Your Account → Sign Out. Use the sample contact button and code `123456`. State resets on reload.

The supplied Figma mockups are flattened screenshots: typography uses the platform typeface, some illustrations and merchant marks are recreated, and OS indicators are supplied by the device. Repeated screenshots are represented as shared screens, scrolled content, or input states rather than separate image-backed views. There are no screenshot assets at runtime.
