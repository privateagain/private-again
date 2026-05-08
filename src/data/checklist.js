export const layers = [
  {
    id: 's1',
    number: 1,
    title: 'Your accounts',
    description: 'Accounts that were shared or set up together don\'t automatically disconnect. Start here.',
    primary: true,
    items: [
      {
        id: 's1-1',
        text: 'Change your primary email password',
        help: 'Your email resets every other account — it\'s the master key.',
      },
      {
        id: 's1-2',
        text: 'Turn on two-step verification for your email',
        help: 'A second lock — even if someone gets your password, they can\'t get in.',
      },
      {
        id: 's1-3',
        text: 'Review who can access your Apple ID or Google account',
        help: 'Shared accounts give access to location, photos, purchases, and messages.',
      },
      {
        id: 's1-4',
        text: 'Check recovery options on important accounts',
        help: 'Recovery phone numbers and backup emails may still be linked to someone else.',
      },
      {
        id: 's1-5',
        text: 'Check email forwarding rules on your own account',
        help: 'Your emails may be silently copied to another address without you knowing.',
      },
      {
        id: 's1-6',
        text: 'Sign out of shared streaming accounts',
        help: 'Netflix, Spotify, Disney+ — whoever pays can see watch history.',
      },
      {
        id: 's1-7',
        text: 'Leave shared family or household accounts',
        help: 'Amazon Household, Apple Family Sharing, Google Family share purchases and location.',
      },
      {
        id: 's1-8',
        text: 'Remove shared access to cloud photo libraries',
        help: 'Shared albums in iCloud or Google Photos still update in real time.',
      },
      {
        id: 's1-9',
        text: 'Change passwords on social media accounts',
        help: 'Helpful if someone else previously had access to your account or device.',
      },
    ],
  },
  {
    id: 's2',
    number: 2,
    title: 'Your devices',
    description: 'What\'s installed on your phone, tablet, or computer matters as much as your passwords.',
    primary: false,
    items: [
      {
        id: 's2-1',
        text: 'Review apps on your phone you didn\'t install',
        help: 'Unknown apps can track location, messages, or microphone access.',
      },
      {
        id: 's2-2',
        text: 'Check which apps have location access',
        help: 'Many apps share your location even when you\'re not using them.',
      },
      {
        id: 's2-3',
        text: 'Check for unknown Bluetooth trackers',
        help: 'AirTags or Tile trackers can be hidden in bags, cars, or belongings.',
      },
      {
        id: 's2-4',
        text: 'Review browser saved passwords',
        help: 'Chrome, Safari, Firefox may have saved passwords that sync across devices.',
      },
      {
        id: 's2-5',
        text: 'Remove fingerprints and Face ID set up by others',
        help: 'Another person\'s biometrics may still unlock your phone or apps.',
      },
      {
        id: 's2-6',
        text: 'Review screen time or device management profiles',
        help: 'These settings can restrict your phone or report your activity elsewhere.',
      },
    ],
  },
  {
    id: 's3',
    number: 3,
    title: 'Your location & presence',
    description: 'Digital location sharing often continues long after you\'ve physically separated.',
    primary: false,
    items: [
      {
        id: 's3-1',
        text: 'Turn off Find My / Find My Friends',
        help: 'Apple\'s Find My shares your real-time location with anyone you\'ve added.',
      },
      {
        id: 's3-2',
        text: 'Check Google Maps location sharing',
        help: 'Google Maps has a separate sharing feature many people forget about.',
      },
      {
        id: 's3-3',
        text: 'Leave Life360 or similar family tracking apps',
        help: 'These apps exist specifically to track location continuously.',
      },
      {
        id: 's3-4',
        text: 'Review location tags on social media posts',
        help: 'Instagram, Facebook, and Snapchat can reveal where you are or live.',
      },
      {
        id: 's3-5',
        text: 'Check if your car shares location data',
        help: 'Connected car apps like Tesla, BMW, and Ford track real-time location.',
      },
      {
        id: 's3-6',
        text: 'Review location sharing on children\'s devices',
        help: 'Apps set up for child safety may still share location with your ex.',
      },
    ],
  },
  {
    id: 's4',
    number: 4,
    title: 'Your practical life',
    description: 'Addresses, finances, and subscriptions that tie your daily life together.',
    primary: false,
    items: [
      {
        id: 's4-1',
        text: 'Update your mailing address',
        help: 'Mail going to a shared address exposes bank cards and legal letters.',
      },
      {
        id: 's4-2',
        text: 'Review joint bank accounts and payment apps',
        help: 'Venmo, PayPal, and bank accounts may still show transaction history.',
      },
      {
        id: 's4-3',
        text: 'Remove shared access to delivery and shopping accounts',
        help: 'Saved addresses in Amazon, DoorDash, and others reveal where you are.',
      },
      {
        id: 's4-4',
        text: 'Review and split shared subscriptions',
        help: 'Any subscription in your ex\'s name can be cancelled or changed.',
      },
      {
        id: 's4-5',
        text: 'Update emergency contacts',
        help: 'Employers, healthcare providers, schools, and other services may still have outdated emergency contact information.',
      },
      {
        id: 's4-6',
        text: 'Check your phone plan',
        help: 'The account holder on a shared plan can see your call and data records.',
      },
      {
        id: 's4-7',
        text: 'Review smart home devices',
        help: 'Cameras, doorbells, and smart speakers may still be accessible to your ex.',
      },
      {
        id: 's4-8',
        text: 'Back up your photos and important documents',
        help: 'Before changing shared accounts, make sure your files are saved somewhere only you control.',
      },
      {
        id: 's4-10',
        text: 'Consider freezing your credit',
        help: 'Free at Equifax, Experian, and TransUnion. Prevents new accounts or loans being opened in your name.',
      },
    ],
  },
]

export const totalItems = layers.reduce((sum, l) => sum + l.items.length, 0)
