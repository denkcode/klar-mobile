// app
// │
// ├── _layout.tsx
// ├── index.tsx
// │
// ├── (auth)
// │   ├── _layout.tsx
// │   │
// │   ├── splash.tsx
// │   ├── onboarding.tsx
// │   ├── sign-in.tsx
// │   ├── sign-up.tsx
// │   ├── forgot-password.tsx
// │   ├── verify-email.tsx
// │   └── reset-password.tsx
// │
// ├── (tabs)
// │   ├── _layout.tsx
// │   │
// │   ├── home
// │   │   └── index.tsx
// │   │
// │   ├── transactions
// │   │   └── index.tsx
// │   │
// │   ├── analytics
// │   │   └── index.tsx
// │   │
// │   └── profile
// │       └── index.tsx
// │
// ├── transaction
// │   ├── create.tsx
// │   ├── [id].tsx
// │   └── edit
// │       └── [id].tsx
// │
// ├── category
// │   ├── index.tsx
// │   ├── create.tsx
// │   ├── [id].tsx
// │   └── edit
// │       └── [id].tsx
// │
// ├── notifications
// │   └── index.tsx
// │
// ├── scan
// │   ├── index.tsx
// │   ├── amount.tsx
// │   ├── payment.tsx
// │   ├── pin.tsx
// │   ├── success.tsx
// │   └── share.tsx
// │
// ├── transfer
// │   ├── index.tsx
// │   ├── amount.tsx
// │   ├── confirm.tsx
// │   └── success.tsx
// │
// ├── settings
// │   ├── index.tsx
// │   ├── account.tsx
// │   ├── security.tsx
// │   ├── appearance.tsx
// │   └── notifications.tsx
// │
// └── modal
//     ├── add-transaction.tsx
//     └── transaction-details.tsx




// src
// ├── api
// ├── components
// ├── hooks
// ├── store
// ├── types
// ├── utils
// ├── constants
// └── theme





// src
// │
// ├── api
// │   ├── auth.api.ts
// │   ├── transaction.api.ts
// │   ├── category.api.ts
// │   └── analytics.api.ts
// │
// ├── components
// │   │
// │   ├── ui
// │   │   ├── Button.tsx
// │   │   ├── Input.tsx
// │   │   ├── Card.tsx
// │   │   ├── Modal.tsx
// │   │   ├── Loader.tsx
// │   │   └── Empty.tsx
// │   │
// │   ├── charts
// │   │   ├── IncomeChart.tsx
// │   │   ├── ExpenseChart.tsx
// │   │   └── PieChart.tsx
// │   │
// │   └── transaction
// │       ├── TransactionCard.tsx
// │       ├── TransactionList.tsx
// │       └── TransactionForm.tsx
// │
// ├── features
// │   │
// │   ├── auth
// │   │   ├── hooks
// │   │   ├── services
// │   │   ├── types
// │   │   └── validations
// │   │
// │   ├── transaction
// │   │   ├── hooks
// │   │   ├── services
// │   │   ├── types
// │   │   └── validations
// │   │
// │   ├── category
// │   │   ├── hooks
// │   │   ├── services
// │   │   └── types
// │   │
// │   └── analytics
// │       ├── hooks
// │       ├── services
// │       └── types
// │
// ├── store
// │   ├── auth.store.ts
// │   ├── transaction.store.ts
// │   ├── category.store.ts
// │   └── settings.store.ts
// │
// ├── hooks
// │   ├── useAuth.ts
// │   ├── useTransactions.ts
// │   └── useCategories.ts
// │
// ├── constants
// │   ├── colors.ts
// │   ├── routes.ts
// │   └── storage.ts
// │
// ├── lib
// │   ├── axios.ts
// │   ├── query-client.ts
// │   └── storage.ts
// │
// ├── types
// │   ├── auth.ts
// │   ├── transaction.ts
// │   ├── category.ts
// │   └── user.ts
// │
// ├── utils
// │   ├── currency.ts
// │   ├── date.ts
// │   └── validation.ts
// │
// └── theme
//     ├── colors.ts
//     ├── spacing.ts
//     └── typography.ts