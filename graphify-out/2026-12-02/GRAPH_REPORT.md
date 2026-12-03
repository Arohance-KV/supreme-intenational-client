# Graph Report - client  (2026-12-02)

## Corpus Check
- 265 files · ~185,121 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1778 nodes · 4816 edges · 90 communities (79 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `24062481`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- companies/[id]/page.tsx
- marketing/page.tsx
- employee/orders/[orderId]/page.tsx
- admin/dashboard.ts
- StatusChip.tsx
- assignments/page.tsx
- StatusChip
- admin/products.ts
- ui.ts
- package.json
- Supreme International — Design System
- taxonomy.ts
- admin/payouts/page.tsx
- app/page.tsx
- lib/catalog.ts
- admin/submissions/[id]/page.tsx
- enquiries.ts
- admin/orders.ts
- company/page.tsx
- lib/api.ts
- reviews/page.tsx
- admin/careers/page.tsx
- compilerOptions
- adminFetch
- useAdminProfile
- account/page.tsx
- react
- next
- blogs/[id]/page.tsx
- BulkImportWizard.tsx
- coupons/page.tsx
- employee/catalog.ts
- apiFetch
- company/quotations/page.tsx
- company/products/page.tsx
- seller/submissions.ts
- enquiries/page.tsx
- QuotationCartView.tsx
- DcNav.tsx
- seller/products.ts
- CartView
- DcFooter
- approvals/page.tsx
- company/orders/page.tsx
- useConfirm
- employee/page.tsx
- quotations/[id]/page.tsx
- wallet/page.tsx
- seller/support.ts
- useEmployeeAuth
- catalog/products/page.tsx
- points-proposals/page.tsx
- admin/support/page.tsx
- otp.ts
- CreateProductModal.tsx
- @tanstack/react-query
- companies/page.tsx
- seller/userAuth.ts
- admin/api.ts
- company/format.ts
- admin/bulkImport.ts
- Reviews.tsx
- fmtDateTime
- companies.ts
- ProductsToolbar.tsx
- seller/payouts.ts
- Per-surface changes
- employee/cart.ts
- performance.ts
- Supreme × Elate — Design System
- DcPhoto
- generate/page.tsx
- getSessionId
- SupremeSection.tsx
- EmployeeWalletPanel
- File Structure
- EmployeeHeader.tsx
- NavProductsMenu.tsx
- README.md
- AGENTS.md
- jest.config.js
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `adminFetch()` - 164 edges
2. `apiFetch()` - 142 edges
3. `react` - 115 edges
4. `next` - 97 edges
5. `ApiError` - 85 edges
6. `@tanstack/react-query` - 75 edges
7. `StatusChip()` - 69 edges
8. `useConfirm()` - 44 edges
9. `useAdminProfile()` - 29 edges
10. `ProductCard()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `1. `components/employee/EmployeeHeader.tsx`` --references--> `CartBadge()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/CartBadge.tsx
- `Task 4: Products list chrome` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → components/ProductCard.tsx
- `2. `app/employee/page.tsx` (dashboard)` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/ProductCard.tsx
- `3. `app/employee/products/page.tsx`` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/ProductCard.tsx
- `Global Constraints` --references--> `EmployeeGuard()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → app/employee/layout.tsx

## Import Cycles
- None detected.

## Communities (90 total, 11 thin omitted)

### Community 0 - "companies/[id]/page.tsx"
Cohesion: 0.10
Nodes (28): AdminCompanyDetailPage(), Avatar(), BulkModal(), CardHeader(), CompanyDetailInner(), CompanyLoginSection(), CompanyProductsSection(), EmployeesSection() (+20 more)

### Community 1 - "marketing/page.tsx"
Cohesion: 0.13
Nodes (30): AdminCaseStudiesPage(), Draft, EMPTY, AdminClientsPage(), Draft, EMPTY, AdminMarketingPage(), Draft (+22 more)

### Community 2 - "employee/orders/[orderId]/page.tsx"
Cohesion: 0.09
Nodes (32): EmployeeCheckoutPage(), handleSubmit(), runCheckout(), Field(), fmt(), fmtDate(), isRetriable(), OrderDetailPage() (+24 more)

### Community 3 - "admin/dashboard.ts"
Cohesion: 0.08
Nodes (46): AdminAnalyticsPage(), ErrorBanner(), inr(), Kpi(), Section(), Skeleton(), Value(), ACTIVITY_ICON (+38 more)

### Community 4 - "StatusChip.tsx"
Cohesion: 0.18
Nodes (10): ADMIN_MAP, COMPANY_STATUS_VARIANT, COMPANY_VARIANT_CLASS, CompanyVariant, EMPLOYEE_MAP, SELLER_ACCOUNT_MAP, SELLER_COLOR_MAP, SELLER_LABEL (+2 more)

### Community 5 - "assignments/page.tsx"
Cohesion: 0.16
Nodes (24): ACTION_COPY, AdminAssignmentsPage(), B2BActions(), B2BAssignment, B2BCustomerInfo(), B2BUserCard(), B2BUserRow(), CompanyCard() (+16 more)

### Community 6 - "StatusChip"
Cohesion: 0.10
Nodes (33): AdminSellerDetailPage(), allowedTransitions(), SellerDetailInner(), SellerEditForm(), SellerPerformancePanel(), SellerProductsSection(), SellerStatusPanel(), AdminSellersPage() (+25 more)

### Community 7 - "admin/products.ts"
Cohesion: 0.14
Nodes (31): actionLabel(), AddVariantForm(), AdminProductDetailPage(), AttributeValuePicker(), FlashSaleEditor(), ImageManager(), inr(), ProductEditForm() (+23 more)

### Community 8 - "ui.ts"
Cohesion: 0.14
Nodes (19): FieldProps, INITIAL_ADDRESS, ForgotPasswordForm(), ForgotPasswordPage(), fmt(), fmtDate(), itemsSummary(), OrderCard() (+11 more)

### Community 9 - "package.json"
Cohesion: 0.05
Nodes (40): eslintConfig, dependencies, next, react, react-dom, @tanstack/react-query, devDependencies, eslint (+32 more)

### Community 10 - "Supreme International — Design System"
Cohesion: 0.08
Nodes (25): Ambient background, Badges / chips (pill, JetBrains Mono, 11px, weight 500), Brand, Buttons, Cards, Colors, Components, CSS custom properties (root `--` tokens) (+17 more)

### Community 11 - "taxonomy.ts"
Cohesion: 0.10
Nodes (35): AddValueForm(), AdminAttributesPage(), AttributeCard(), AttributesList(), CreateAttributeForm(), EditAttributeInline(), EditValueForm(), ValueChip() (+27 more)

### Community 12 - "admin/payouts/page.tsx"
Cohesion: 0.17
Nodes (20): AdminPayoutsPage(), DetailDrawer(), handleSettle(), DetailDrawerProps, PAYOUT_STATUSES, PayoutsTable(), RowSettleButton(), handleSettle() (+12 more)

### Community 13 - "app/page.tsx"
Cohesion: 0.23
Nodes (11): HomePage(), AddButton(), floats, HomeHeroFloats(), stock(), ScrollRow(), Brand(), fallbackBrands (+3 more)

### Community 14 - "lib/catalog.ts"
Cohesion: 0.16
Nodes (20): PageProps, ProductsPage(), generateMetadata(), PageProps, ProductPage(), WishlistPage(), MoreProducts(), ProductCard() (+12 more)

### Community 15 - "admin/submissions/[id]/page.tsx"
Cohesion: 0.11
Nodes (35): AdminSubmissionDetailPage(), AttributeReviewPanel(), CategoryReviewPanel(), ModeratePanel(), ResolveRow(), SubmissionDetailInner(), VariantsTable(), AdminSubmissionsPage() (+27 more)

### Community 16 - "enquiries.ts"
Cohesion: 0.08
Nodes (29): AdminLeadsPage(), FOLLOW_UP_STATUSES, formatDate(), getErrorMessage(), LEAD_TYPES, LeadsTable(), LeadStatusCell(), handleChange() (+21 more)

### Community 17 - "admin/orders.ts"
Cohesion: 0.10
Nodes (28): AdminOrderDetailPage(), handleRefund(), handleStatusChange(), formatDate(), getErrorMessage(), inr(), NEXT_STATUSES, AdminOrdersPage() (+20 more)

### Community 18 - "company/page.tsx"
Cohesion: 0.14
Nodes (21): BrandLogoCard(), CHART_SUBTITLE, compact(), CompanyOverviewPage(), fmtBucket(), MONTHS, niceCeil(), RANGE_LABEL (+13 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.24
Nodes (3): ApiError, ApiFetchOptions, AuthResponse

### Community 20 - "reviews/page.tsx"
Cohesion: 0.08
Nodes (36): AdminCustomersPage(), Filter, FILTERS, initials(), TYPE_STYLE, AdminReviewsPage(), blankCreateForm(), CreateReviewModal() (+28 more)

### Community 21 - "admin/careers/page.tsx"
Cohesion: 0.16
Nodes (23): AdminCareersPage(), APP_STATUSES, AppDraft, ApplicationsTab(), ApplicationStatusCell(), EMPTY_APP, EMPTY_OPENING, errMsg() (+15 more)

### Community 22 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 23 - "adminFetch"
Cohesion: 0.25
Nodes (16): AdminUsersPage(), Draft, EMPTY, fmtDate(), ROLE_CHIP, ROLES, adminFetch(), Role (+8 more)

### Community 24 - "useAdminProfile"
Cohesion: 0.10
Nodes (30): AdminLayout(), PUBLIC, AdminSettingsPage(), ChangePasswordSection(), fmtDate(), ProfileSection(), AdminGuard(), noopSubscribe() (+22 more)

### Community 25 - "account/page.tsx"
Cohesion: 0.11
Nodes (30): AccountPage(), CAT_HEADS, Catalogue, Empty(), formatDate(), formatINR(), initials(), Profile (+22 more)

### Community 26 - "react"
Cohesion: 0.17
Nodes (33): AdminLoginPage(), CompanyLoginPage(), LoginForm(), EmployeeLoginPage(), LoginForm(), LoginForm(), LoginPage(), SellerApplyPage() (+25 more)

### Community 27 - "next"
Cohesion: 0.23
Nodes (11): ActivateForm(), ActivatePage(), ResetPasswordForm(), ResetPasswordPage(), AuthResponse, useActivate(), useResetPassword(), useVerifyInvite() (+3 more)

### Community 28 - "blogs/[id]/page.tsx"
Cohesion: 0.21
Nodes (17): AdminBlogEditorPage(), blankForm(), CreateBlogForm(), handleSubmit(), EditBlogForm(), handleSubmit(), joinTags(), parseTags() (+9 more)

### Community 29 - "BulkImportWizard.tsx"
Cohesion: 0.08
Nodes (31): BulkImportPreviewReport(), ImageEntry, BulkImportWizard(), goToPreview(), startCommit(), chunkByHandle(), getImportApi(), ImageEntry (+23 more)

### Community 30 - "coupons/page.tsx"
Cohesion: 0.17
Nodes (20): AdminCouponsPage(), blankForm(), CouponFormModal(), buildPayload(), handleSubmit(), CouponFormModalProps, CouponRow(), CouponsTable() (+12 more)

### Community 31 - "employee/catalog.ts"
Cohesion: 0.08
Nodes (34): EmployeeProductsPage(), toggleAttr(), toggleCat(), FilterSidebar(), Sheet(), SORT_OPTIONS, EmployeeProductPage(), PageProps (+26 more)

### Community 32 - "apiFetch"
Cohesion: 0.18
Nodes (26): AddEmployeeModal(), BulkPointsModal(), CompanyEmployeesPage(), employeeName(), EmployeeRow(), RequestPointsModal(), TopUpStepper(), apiFetch() (+18 more)

### Community 33 - "company/quotations/page.tsx"
Cohesion: 0.12
Nodes (22): CompanyQuotationsPage(), EnquiryRow(), EnvelopeIcon(), RaiseEnquiryModal(), RequestProductsModal(), CompanyQuotation, CompanyQuotationContact, CompanyQuotationItem (+14 more)

### Community 34 - "company/products/page.tsx"
Cohesion: 0.17
Nodes (16): CompanyProductsPage(), PencilIcon(), ProductRow(), ProductThumbnail(), PageHeader(), CompanyProduct, PatchProductBody, PatchProductResult (+8 more)

### Community 35 - "seller/submissions.ts"
Cohesion: 0.13
Nodes (28): SubmissionDetailPage(), NewSubmissionPage(), BulkVariantPanel(), Cat, CatAttr, emptyVariant(), LocalAttr, LocalVariant (+20 more)

### Community 36 - "enquiries/page.tsx"
Cohesion: 0.21
Nodes (16): AdminEnquiriesPage(), ContactLeadsList(), EnquiryList(), ErrorBanner(), NEXT_STATUS, Pager(), Skeleton(), STATUS_LABEL (+8 more)

### Community 37 - "QuotationCartView.tsx"
Cohesion: 0.14
Nodes (26): CartPage(), CartShell(), EmptyCart(), formatPrice(), QuotationPage(), CartItemRow(), CartItemRowProps, formatPrice() (+18 more)

### Community 38 - "DcNav.tsx"
Cohesion: 0.12
Nodes (20): app_globals, geistMono, geistSans, jakarta, jbMono, metadata, RootLayout(), Providers() (+12 more)

### Community 39 - "seller/products.ts"
Cohesion: 0.10
Nodes (31): SellerDashboardPage(), STATUS_LABEL, AddVariantForm(), ProductDetailPage(), VariantRow(), ProductRow(), SellerProductsPage(), SubmissionsPage() (+23 more)

### Community 40 - "CartView"
Cohesion: 0.17
Nodes (12): CartView(), formatPrice(), Task 6: Shared CartView + employee cart wrapper, 5. Cart — `app/employee/cart/page.tsx` + shared `components/CartView.tsx`, Constraints (project rules), Deliberately NOT doing (YAGNI), Employee Portal Redesign — Design, Goal (+4 more)

### Community 41 - "DcFooter"
Cohesion: 0.09
Nodes (27): AboutPage(), advantages, advTags, directors, jakarta, metadata, mono, stats (+19 more)

### Community 42 - "approvals/page.tsx"
Cohesion: 0.24
Nodes (14): actionChipLabel(), AdminApprovalsPage(), ApprovalChangePanel(), ApprovalRow(), ChangeFieldRow(), groupByType(), TYPE_LABEL, ApprovalChangeDetail (+6 more)

### Community 43 - "company/orders/page.tsx"
Cohesion: 0.23
Nodes (11): CompanyOrdersPage(), TABS, buildQuery(), CompanyOrdersFilter, CompanyOrderSummary, exportCompanyOrdersCsv(), OrdersPage, OrdersPagination (+3 more)

### Community 44 - "useConfirm"
Cohesion: 0.17
Nodes (14): AdminBlogsPage(), BlogRow(), BlogsTable(), AlertOptions, ConfirmContext, ConfirmContextValue, ConfirmOptions, DialogState (+6 more)

### Community 45 - "employee/page.tsx"
Cohesion: 0.25
Nodes (11): EmployeeDashboard(), AnnouncementsSection(), CompanyAbout(), Block(), ContentBlocks(), FeaturedProducts(), PortalHero(), PromotionBanner() (+3 more)

### Community 46 - "quotations/[id]/page.tsx"
Cohesion: 0.27
Nodes (13): AdminQuotationDetailPage(), editedItems(), handleApprove(), handleSaveDraft(), handleStatusChange(), handleSubmitForApproval(), getErrorMessage(), QUOTATION_STATUSES (+5 more)

### Community 47 - "wallet/page.tsx"
Cohesion: 0.25
Nodes (12): FILTERS, formatDate(), inr(), isCredit(), SOURCE_LABEL, WalletPage(), Task 10: Wallet, LedgerEntry (+4 more)

### Community 48 - "seller/support.ts"
Cohesion: 0.25
Nodes (12): CHIP, SellerSupportPage(), Thread(), Paginated, SupportTicket, T, TicketMessage, TicketStatus (+4 more)

### Community 49 - "useEmployeeAuth"
Cohesion: 0.31
Nodes (7): EmployeeGuard(), EmployeeLayout(), PUBLIC, EmployeeFooter(), EmployeeTabBar(), TABS, useEmployeeAuth()

### Community 50 - "catalog/products/page.tsx"
Cohesion: 0.43
Nodes (6): AdminProductsPage(), inr(), ProductRow(), ProductsTable(), useAdminProductsInfinite(), useDeleteProduct()

### Community 51 - "points-proposals/page.tsx"
Cohesion: 0.36
Nodes (8): CompanyName(), PointsProposalsPage(), useCompany(), AdminPointsProposal, DecideProposalBody, PROPOSALS_KEY, useDecideProposal(), usePendingProposals()

### Community 52 - "admin/support/page.tsx"
Cohesion: 0.31
Nodes (11): AdminSupportPage(), FILTERS, Thread(), AdminTicket, Paginated, TicketStatus, useAdminClose(), useAdminReply() (+3 more)

### Community 53 - "otp.ts"
Cohesion: 0.33
Nodes (8): OtpModal(), OtpModalProps, RequestOtpBody, RequestOtpResult, useRequestOtp(), useVerifyOtp(), VerifyOtpBody, VerifyOtpResult

### Community 54 - "CreateProductModal.tsx"
Cohesion: 0.19
Nodes (11): ComboAdd(), CompanyCatalogSection(), CreateProductModal(), COMPANIES_LIST_KEY(), COMPANY_CATALOG_KEY(), useCompanies(), useCompanyCatalog(), useUpdateCompanyCatalog() (+3 more)

### Community 55 - "@tanstack/react-query"
Cohesion: 0.24
Nodes (9): Field(), initials(), memberSince(), ProfilePage(), STATUS_CHIP, EmployeeProfile, useEmployeeProfile(), useForgotPassword() (+1 more)

### Community 56 - "companies/page.tsx"
Cohesion: 0.22
Nodes (11): AdminCompaniesPage(), blankForm(), CompaniesTable(), CompanyAvatar(), CompanyRow(), CreateCompanyModal(), CreateCompanyModalProps, ModelPill() (+3 more)

### Community 57 - "seller/userAuth.ts"
Cohesion: 0.23
Nodes (9): ForgotPasswordForm(), SellerForgotPasswordPage(), ResetPasswordForm(), SellerResetPasswordPage(), ApplyBody, T, useSellerApply(), useSellerForgotPassword() (+1 more)

### Community 58 - "admin/api.ts"
Cohesion: 0.22
Nodes (8): AdminLoginCodesPage(), fmtSent(), STATUS_CHIP, _nav, mockApiFetch, LoginCodeRow, LoginCodesPage, useAdminLoginCodes()

### Community 59 - "company/format.ts"
Cohesion: 0.42
Nodes (6): CompanyOrderDetailPage(), useCompanyOrder(), formatDate(), formatLakh(), initials(), parsePointsInput()

### Community 60 - "admin/bulkImport.ts"
Cohesion: 0.21
Nodes (13): done(), apiBase(), authHeaders(), commitImportBatch(), downloadTemplate(), parseSheet(), previewImport(), uploadFolder() (+5 more)

### Community 61 - "Reviews.tsx"
Cohesion: 0.11
Nodes (24): CompanyGuard(), CompanyLayout(), PUBLIC, SellerLayout(), CompanySidebar(), NAV, Review, ReviewForm() (+16 more)

### Community 62 - "fmtDateTime"
Cohesion: 0.23
Nodes (11): AdminCustomerDetailPage(), AdminQuotationsPage(), AnalyticsCards(), QUOTATION_STATUSES, QuotationsTable(), SourceChip(), useCustomer(), QuotationStatus (+3 more)

### Community 63 - "companies.ts"
Cohesion: 0.08
Nodes (30): CompanyEditForm(), PortalBrandingSection(), CompaniesListResponse, COMPANY_KEY(), COMPANY_PRODUCTS_KEY(), CompanyCatalog, CompanyCatalogProduct, CompanyLogin (+22 more)

### Community 64 - "ProductsToolbar.tsx"
Cohesion: 0.23
Nodes (10): cap(), CatalogueOptions, GenerateCatalogueModal(), GenerateResult, KNOWN_KEYS, OPTION_LABELS, ProductsToolbar(), Sheet() (+2 more)

### Community 65 - "seller/payouts.ts"
Cohesion: 0.31
Nodes (8): inr(), PayoutsPage(), STATUS_CHIP, Paginated, Payout, T, useEarningsSummary(), usePayouts()

### Community 66 - "Per-surface changes"
Cohesion: 0.22
Nodes (9): 1. `components/employee/EmployeeHeader.tsx`, 2. `app/employee/page.tsx` (dashboard), 3. `app/employee/products/page.tsx`, 4. `app/employee/products/[slug]/page.tsx`, 6. `app/employee/checkout/page.tsx`, 7. Orders — `app/employee/orders/page.tsx` + `[orderId]/page.tsx`, 8. `app/employee/wallet/page.tsx`, 9. Auth pages ×4 — `login`, `activate`, `forgot-password`, `reset-password` (+1 more)

### Community 67 - "employee/cart.ts"
Cohesion: 0.60
Nodes (4): EmployeeCartPage(), KEY, useEmployeeCart(), useEmployeeCartMutations()

### Community 68 - "performance.ts"
Cohesion: 0.36
Nodes (6): FUNNEL_TONE, inr(), SellerPerformancePage(), SellerPerformance, T, useSellerPerformance()

### Community 70 - "Supreme × Elate — Design System"
Cohesion: 0.20
Nodes (9): Animations (`--animate-*` tokens + keyframes in `globals.css`), Auth pages (applied pattern), Colors (`@theme` tokens → Tailwind utilities), Component patterns (canonical class strings — `components/employee/ui.ts`), Glass surface, Gradients, Radii & shadows, Supreme × Elate — Design System (+1 more)

### Community 73 - "DcPhoto"
Cohesion: 0.15
Nodes (21): BlogListPage(), fmt(), metadata, BlogPostPage(), fmt(), ClientCaseStudies(), ClientsPage(), DcPhoto() (+13 more)

### Community 76 - "generate/page.tsx"
Cohesion: 0.11
Nodes (19): ChargeRow, GenerateDocsPage(), GenerateInner(), inr(), Attribute, AttributeValue, CategoryItem, Filters() (+11 more)

### Community 77 - "getSessionId"
Cohesion: 0.19
Nodes (15): CompanyProfile, PROFILE_KEY, T, uploadCompanyLogo(), useUploadCompanyLogo(), apiBase(), authHeaders(), commitImportBatch() (+7 more)

### Community 78 - "SupremeSection.tsx"
Cohesion: 0.29
Nodes (9): Icon(), IconGift(), IconProps, IconShield(), IconSupport(), IconTarget(), RESOURCES, STATS (+1 more)

### Community 79 - "EmployeeWalletPanel"
Cohesion: 0.31
Nodes (6): EmployeeWalletPanel(), EMPLOYEE_WALLET_KEY(), useCreditWallet(), useDebitWallet(), useEmployeeWallet(), useIssueCoupon()

### Community 80 - "File Structure"
Cohesion: 0.15
Nodes (12): handleLogout(), Employee Portal Redesign Implementation Plan, File Structure, Global Constraints, Self-Review, Task 11: Auth pages ×4 (login, activate, forgot-password, reset-password), Task 12: Final verification + graph update, Task 1: Shared UI constants module (+4 more)

### Community 81 - "EmployeeHeader.tsx"
Cohesion: 0.39
Nodes (5): CartBadge(), CartBadgeProps, EmployeeHeader(), readableTextColor(), useEmployeeCompany()

### Community 82 - "NavProductsMenu.tsx"
Cohesion: 0.33
Nodes (7): NavProductsMenu(), loadProducts(), openMenu(), selectCategory(), _productsCache, Category, getCategories()

### Community 88 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **479 isolated node(s):** `jakarta`, `mono`, `metadata`, `stats`, `directors` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 564 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `companies/[id]/page.tsx`, `marketing/page.tsx`, `employee/orders/[orderId]/page.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `StatusChip`, `admin/products.ts`, `ui.ts`, `package.json`, `taxonomy.ts`, `admin/payouts/page.tsx`, `app/page.tsx`, `lib/catalog.ts`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `admin/careers/page.tsx`, `adminFetch`, `useAdminProfile`, `account/page.tsx`, `next`, `blogs/[id]/page.tsx`, `BulkImportWizard.tsx`, `coupons/page.tsx`, `employee/catalog.ts`, `apiFetch`, `company/quotations/page.tsx`, `company/products/page.tsx`, `seller/submissions.ts`, `enquiries/page.tsx`, `QuotationCartView.tsx`, `DcNav.tsx`, `seller/products.ts`, `DcFooter`, `approvals/page.tsx`, `company/orders/page.tsx`, `useConfirm`, `quotations/[id]/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `useEmployeeAuth`, `catalog/products/page.tsx`, `points-proposals/page.tsx`, `admin/support/page.tsx`, `otp.ts`, `CreateProductModal.tsx`, `companies/page.tsx`, `seller/userAuth.ts`, `admin/api.ts`, `company/format.ts`, `Reviews.tsx`, `fmtDateTime`, `companies.ts`, `ProductsToolbar.tsx`, `DcPhoto`, `generate/page.tsx`, `NavProductsMenu.tsx`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `companies/[id]/page.tsx`, `employee/orders/[orderId]/page.tsx`, `StatusChip`, `admin/products.ts`, `ui.ts`, `package.json`, `admin/payouts/page.tsx`, `app/page.tsx`, `lib/catalog.ts`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `lib/api.ts`, `reviews/page.tsx`, `useAdminProfile`, `account/page.tsx`, `react`, `blogs/[id]/page.tsx`, `employee/catalog.ts`, `company/products/page.tsx`, `seller/submissions.ts`, `QuotationCartView.tsx`, `DcNav.tsx`, `seller/products.ts`, `DcFooter`, `company/orders/page.tsx`, `useConfirm`, `employee/page.tsx`, `quotations/[id]/page.tsx`, `useEmployeeAuth`, `catalog/products/page.tsx`, `CreateProductModal.tsx`, `@tanstack/react-query`, `companies/page.tsx`, `seller/userAuth.ts`, `company/format.ts`, `Reviews.tsx`, `fmtDateTime`, `ProductsToolbar.tsx`, `employee/cart.ts`, `DcPhoto`, `generate/page.tsx`, `SupremeSection.tsx`, `EmployeeHeader.tsx`, `NavProductsMenu.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `marketing/page.tsx`, `employee/orders/[orderId]/page.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `StatusChip`, `admin/products.ts`, `ui.ts`, `package.json`, `taxonomy.ts`, `admin/payouts/page.tsx`, `lib/catalog.ts`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `admin/careers/page.tsx`, `adminFetch`, `useAdminProfile`, `account/page.tsx`, `react`, `next`, `blogs/[id]/page.tsx`, `coupons/page.tsx`, `employee/catalog.ts`, `apiFetch`, `company/quotations/page.tsx`, `company/products/page.tsx`, `seller/submissions.ts`, `QuotationCartView.tsx`, `DcNav.tsx`, `seller/products.ts`, `DcFooter`, `approvals/page.tsx`, `company/orders/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `catalog/products/page.tsx`, `points-proposals/page.tsx`, `admin/support/page.tsx`, `otp.ts`, `seller/userAuth.ts`, `admin/api.ts`, `Reviews.tsx`, `companies.ts`, `ProductsToolbar.tsx`, `seller/payouts.ts`, `employee/cart.ts`, `performance.ts`, `generate/page.tsx`, `getSessionId`, `EmployeeHeader.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `jakarta`, `mono`, `metadata` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `companies/[id]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1006006006006006 - nodes in this community are weakly interconnected._
- **Should `marketing/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Should `employee/orders/[orderId]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._