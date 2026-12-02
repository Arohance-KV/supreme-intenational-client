# Graph Report - client  (2026-12-02)

## Corpus Check
- 267 files · ~186,049 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1795 nodes · 4852 edges · 98 communities (85 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9956d53`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- companies/[id]/page.tsx
- marketing/page.tsx
- employee/orders/page.tsx
- admin/dashboard.ts
- StatusChip
- assignments/page.tsx
- sellers/[id]/page.tsx
- admin/products.ts
- checkout/page.tsx
- package.json
- Supreme International — Design System
- categories/page.tsx
- useConfirm
- app/page.tsx
- useAuth
- admin/submissions/[id]/page.tsx
- enquiries.ts
- admin/orders.ts
- company/page.tsx
- lib/api.ts
- reviews/page.tsx
- admin/careers/page.tsx
- compilerOptions
- users/page.tsx
- AdminShell.tsx
- account/page.tsx
- next
- employee/userAuth.ts
- blogs/[id]/page.tsx
- taxonomy.ts
- coupons/page.tsx
- employee/catalog.ts
- employees/page.tsx
- company/quotations/page.tsx
- react
- seller/submissions.ts
- DcPhoto
- QuotationCartView.tsx
- app/layout.tsx
- seller/products.ts
- employee/cart.ts
- DcFooter
- approvals/page.tsx
- company/orders/page.tsx
- ConfirmDialog.tsx
- ui.ts
- quotations/[id]/page.tsx
- wallet/page.tsx
- seller/support.ts
- EmployeeHeader.tsx
- catalog/products/page.tsx
- points-proposals/page.tsx
- admin/support/page.tsx
- otp.ts
- lib/catalog.ts
- @tanstack/react-query
- companies/page.tsx
- seller/userAuth.ts
- login-codes/page.tsx
- company/format.ts
- getSessionId
- lib/auth.ts
- inr
- companies.ts
- adminFetch
- seller/payouts.ts
- Per-surface changes
- apiFetch
- performance.ts
- Supreme × Elate — Design System
- lib/content.ts
- generate/page.tsx
- seller/bulkImport.ts
- SupremeSection.tsx
- EmployeeWalletPanel
- File Structure
- authPages.test.tsx
- quotation.ts
- employee/orders/[orderId]/page.tsx
- PortalBrandingSection
- useAdminProfile
- employee/products/[slug]/page.tsx
- lib/userAuth.ts
- README.md
- DcNav.tsx
- CsvImportButton.tsx
- AGENTS.md
- next.config.ts
- jest.config.js
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `adminFetch()` - 164 edges
2. `apiFetch()` - 144 edges
3. `react` - 116 edges
4. `next` - 97 edges
5. `ApiError` - 87 edges
6. `@tanstack/react-query` - 77 edges
7. `StatusChip()` - 69 edges
8. `useConfirm()` - 44 edges
9. `useAdminProfile()` - 29 edges
10. `ProductCard()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: EmployeeHeader → glass nav` --references--> `handleLogout()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → app/employee/profile/page.tsx
- `1. `components/employee/EmployeeHeader.tsx`` --references--> `CartBadge()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/CartBadge.tsx
- `Task 6: Shared CartView + employee cart wrapper` --references--> `CartView()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → components/CartView.tsx
- `Task 4: Products list chrome` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → components/ProductCard.tsx
- `2. `app/employee/page.tsx` (dashboard)` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/ProductCard.tsx

## Import Cycles
- None detected.

## Communities (98 total, 13 thin omitted)

### Community 0 - "companies/[id]/page.tsx"
Cohesion: 0.10
Nodes (24): AdminCompanyDetailPage(), Avatar(), BulkModal(), CardHeader(), ComboAdd(), CompanyCatalogSection(), CompanyDetailInner(), CompanyLoginSection() (+16 more)

### Community 1 - "marketing/page.tsx"
Cohesion: 0.13
Nodes (30): AdminCaseStudiesPage(), Draft, EMPTY, AdminClientsPage(), Draft, EMPTY, AdminMarketingPage(), Draft (+22 more)

### Community 2 - "employee/orders/page.tsx"
Cohesion: 0.16
Nodes (17): fmt(), fmtDate(), itemsSummary(), OrderCard(), OrdersPage(), TABS, normaliseOrders(), OrderBilling (+9 more)

### Community 3 - "admin/dashboard.ts"
Cohesion: 0.08
Nodes (46): AdminAnalyticsPage(), ErrorBanner(), inr(), Kpi(), Section(), Skeleton(), Value(), ACTIVITY_ICON (+38 more)

### Community 4 - "StatusChip"
Cohesion: 0.13
Nodes (19): AdminBlogsPage(), BlogRow(), BlogsTable(), AdminSubmissionsPage(), SubmissionRow(), SubmissionsTable(), ADMIN_MAP, COMPANY_STATUS_VARIANT (+11 more)

### Community 5 - "assignments/page.tsx"
Cohesion: 0.16
Nodes (24): ACTION_COPY, AdminAssignmentsPage(), B2BActions(), B2BAssignment, B2BCustomerInfo(), B2BUserCard(), B2BUserRow(), CompanyCard() (+16 more)

### Community 6 - "sellers/[id]/page.tsx"
Cohesion: 0.10
Nodes (32): AdminSellerDetailPage(), allowedTransitions(), SellerDetailInner(), SellerEditForm(), SellerPerformancePanel(), SellerProductsSection(), SellerStatusPanel(), AdminSellersPage() (+24 more)

### Community 7 - "admin/products.ts"
Cohesion: 0.15
Nodes (30): actionLabel(), AddVariantForm(), AdminProductDetailPage(), AttributeValuePicker(), FlashSaleEditor(), ImageManager(), inr(), ProductEditForm() (+22 more)

### Community 8 - "checkout/page.tsx"
Cohesion: 0.15
Nodes (16): EmployeeCheckoutPage(), handleSubmit(), runCheckout(), Field(), FieldProps, INITIAL_ADDRESS, handleRetry(), CheckoutPayload (+8 more)

### Community 9 - "package.json"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, react, react-dom, @tanstack/react-query, devDependencies, eslint (+35 more)

### Community 10 - "Supreme International — Design System"
Cohesion: 0.08
Nodes (25): Ambient background, Badges / chips (pill, JetBrains Mono, 11px, weight 500), Brand, Buttons, Cards, Colors, Components, CSS custom properties (root `--` tokens) (+17 more)

### Community 11 - "categories/page.tsx"
Cohesion: 0.29
Nodes (10): AdminCategoriesPage(), CategoriesTable(), CategoryRow(), CreateCategoryForm(), EditCategoryRow(), AdminCategory, CreateCategoryBody, UpdateCategoryBody (+2 more)

### Community 12 - "useConfirm"
Cohesion: 0.18
Nodes (18): AdminPayoutsPage(), DetailDrawer(), DetailDrawerProps, PAYOUT_STATUSES, PayoutsTable(), RowSettleButton(), RowSettleButtonProps, useConfirm() (+10 more)

### Community 13 - "app/page.tsx"
Cohesion: 0.19
Nodes (13): HomePage(), NavProductsMenu(), loadProducts(), openMenu(), selectCategory(), _productsCache, ScrollRow(), Brand() (+5 more)

### Community 14 - "useAuth"
Cohesion: 0.16
Nodes (19): generateMetadata(), PageProps, ProductPage(), WishlistPage(), Review, ReviewForm(), Reviews(), ReviewsProps (+11 more)

### Community 15 - "admin/submissions/[id]/page.tsx"
Cohesion: 0.12
Nodes (31): AdminSubmissionDetailPage(), AttributeReviewPanel(), CategoryReviewPanel(), ModeratePanel(), ResolveRow(), SubmissionDetailInner(), VariantsTable(), AdminSubmission (+23 more)

### Community 16 - "enquiries.ts"
Cohesion: 0.06
Nodes (45): AdminEnquiriesPage(), ContactLeadsList(), EnquiryList(), ErrorBanner(), NEXT_STATUS, Pager(), Skeleton(), STATUS_LABEL (+37 more)

### Community 17 - "admin/orders.ts"
Cohesion: 0.10
Nodes (28): AdminOrderDetailPage(), handleRefund(), handleStatusChange(), formatDate(), getErrorMessage(), inr(), NEXT_STATUSES, AdminOrdersPage() (+20 more)

### Community 18 - "company/page.tsx"
Cohesion: 0.14
Nodes (21): BrandLogoCard(), CHART_SUBTITLE, compact(), CompanyOverviewPage(), fmtBucket(), MONTHS, niceCeil(), RANGE_LABEL (+13 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.18
Nodes (11): CareerDetailPage(), jakarta, mono, HIDE, Popup, ApiError, ApiFetchOptions, ApplyInput (+3 more)

### Community 20 - "reviews/page.tsx"
Cohesion: 0.08
Nodes (36): AdminCustomersPage(), Filter, FILTERS, initials(), TYPE_STYLE, AdminReviewsPage(), blankCreateForm(), CreateReviewModal() (+28 more)

### Community 21 - "admin/careers/page.tsx"
Cohesion: 0.16
Nodes (23): AdminCareersPage(), APP_STATUSES, AppDraft, ApplicationsTab(), ApplicationStatusCell(), EMPTY_APP, EMPTY_OPENING, errMsg() (+15 more)

### Community 22 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 23 - "users/page.tsx"
Cohesion: 0.24
Nodes (15): AdminUsersPage(), Draft, EMPTY, fmtDate(), ROLE_CHIP, ROLES, Role, AdminUser (+7 more)

### Community 24 - "AdminShell.tsx"
Cohesion: 0.13
Nodes (23): AdminLayout(), PUBLIC, AdminGuard(), noopSubscribe(), PUBLIC, AdminShell(), ICON, isNavItem() (+15 more)

### Community 25 - "account/page.tsx"
Cohesion: 0.20
Nodes (18): AccountPage(), CAT_HEADS, Catalogue, Empty(), formatDate(), formatINR(), initials(), Profile (+10 more)

### Community 26 - "next"
Cohesion: 0.25
Nodes (22): AdminLoginPage(), CompanyLoginPage(), LoginForm(), EmployeeLoginPage(), LoginForm(), SellerLoginPage(), STATUS_MSG, DcWordmark() (+14 more)

### Community 27 - "employee/userAuth.ts"
Cohesion: 0.23
Nodes (12): ActivateForm(), ActivatePage(), ForgotPasswordForm(), ForgotPasswordPage(), ResetPasswordForm(), ResetPasswordPage(), primaryBtn, AuthResponse (+4 more)

### Community 28 - "blogs/[id]/page.tsx"
Cohesion: 0.19
Nodes (19): AdminBlogEditorPage(), blankForm(), CreateBlogForm(), handleSubmit(), EditBlogForm(), handleSubmit(), joinTags(), parseTags() (+11 more)

### Community 29 - "taxonomy.ts"
Cohesion: 0.05
Nodes (56): AddValueForm(), AdminAttributesPage(), AttributeCard(), AttributesList(), CreateAttributeForm(), EditAttributeInline(), EditValueForm(), ValueChip() (+48 more)

### Community 30 - "coupons/page.tsx"
Cohesion: 0.17
Nodes (20): AdminCouponsPage(), blankForm(), CouponFormModal(), buildPayload(), handleSubmit(), CouponFormModalProps, CouponRow(), CouponsTable() (+12 more)

### Community 31 - "employee/catalog.ts"
Cohesion: 0.15
Nodes (17): EmployeeProductsPage(), toggleAttr(), toggleCat(), FilterSidebar(), Sheet(), SORT_OPTIONS, Pagination, EmployeeAttribute (+9 more)

### Community 32 - "employees/page.tsx"
Cohesion: 0.17
Nodes (25): AddEmployeeModal(), BulkPointsModal(), CompanyEmployeesPage(), employeeName(), EmployeeRow(), RequestPointsModal(), TopUpStepper(), AddEmployeeBody (+17 more)

### Community 33 - "company/quotations/page.tsx"
Cohesion: 0.12
Nodes (21): CompanyQuotationsPage(), EnquiryRow(), EnvelopeIcon(), RaiseEnquiryModal(), CompanyQuotation, CompanyQuotationContact, CompanyQuotationItem, CompanyQuotationsResult (+13 more)

### Community 34 - "react"
Cohesion: 0.18
Nodes (17): CompanyProductsPage(), PencilIcon(), ProductRow(), ProductThumbnail(), RequestProductsModal(), CompanyProduct, PatchProductBody, PatchProductResult (+9 more)

### Community 35 - "seller/submissions.ts"
Cohesion: 0.14
Nodes (28): SubmissionDetailPage(), NewSubmissionPage(), BulkVariantPanel(), Cat, CatAttr, emptyVariant(), LocalAttr, LocalVariant (+20 more)

### Community 36 - "DcPhoto"
Cohesion: 0.13
Nodes (18): BlogListPage(), fmt(), metadata, benefits, CareersPage(), heroPills, jakarta, mono (+10 more)

### Community 37 - "QuotationCartView.tsx"
Cohesion: 0.18
Nodes (21): CartPage(), CartShell(), EmptyCart(), formatPrice(), QuotationPage(), CartItemRow(), CartItemRowProps, formatPrice() (+13 more)

### Community 38 - "app/layout.tsx"
Cohesion: 0.17
Nodes (14): app_globals, geistMono, geistSans, jakarta, jbMono, metadata, RootLayout(), Providers() (+6 more)

### Community 39 - "seller/products.ts"
Cohesion: 0.09
Nodes (34): SellerLayout(), SellerDashboardPage(), STATUS_LABEL, AddVariantForm(), ProductDetailPage(), VariantRow(), ProductRow(), SellerProductsPage() (+26 more)

### Community 40 - "employee/cart.ts"
Cohesion: 0.12
Nodes (18): EmployeeCartPage(), CartView(), formatPrice(), Employee Portal Redesign Implementation Plan, Global Constraints, Self-Review, 5. Cart — `app/employee/cart/page.tsx` + shared `components/CartView.tsx`, Constraints (project rules) (+10 more)

### Community 41 - "DcFooter"
Cohesion: 0.15
Nodes (15): AboutPage(), advantages, advTags, directors, jakarta, metadata, mono, stats (+7 more)

### Community 42 - "approvals/page.tsx"
Cohesion: 0.24
Nodes (14): actionChipLabel(), AdminApprovalsPage(), ApprovalChangePanel(), ApprovalRow(), ChangeFieldRow(), groupByType(), TYPE_LABEL, ApprovalChangeDetail (+6 more)

### Community 43 - "company/orders/page.tsx"
Cohesion: 0.21
Nodes (12): CompanyOrdersPage(), TABS, PageHeader(), buildQuery(), CompanyOrdersFilter, CompanyOrderSummary, exportCompanyOrdersCsv(), OrdersPage (+4 more)

### Community 44 - "ConfirmDialog.tsx"
Cohesion: 0.29
Nodes (7): AlertOptions, ConfirmContext, ConfirmContextValue, ConfirmOptions, DialogState, Tone, react-dom

### Community 45 - "ui.ts"
Cohesion: 0.23
Nodes (13): EmployeeDashboard(), AnnouncementsSection(), CompanyAbout(), Block(), ContentBlocks(), FeaturedProducts(), PortalHero(), PromotionBanner() (+5 more)

### Community 46 - "quotations/[id]/page.tsx"
Cohesion: 0.27
Nodes (13): AdminQuotationDetailPage(), editedItems(), handleApprove(), handleSaveDraft(), handleStatusChange(), handleSubmitForApproval(), getErrorMessage(), QUOTATION_STATUSES (+5 more)

### Community 47 - "wallet/page.tsx"
Cohesion: 0.25
Nodes (12): FILTERS, formatDate(), inr(), isCredit(), SOURCE_LABEL, WalletPage(), Task 10: Wallet, LedgerEntry (+4 more)

### Community 48 - "seller/support.ts"
Cohesion: 0.25
Nodes (12): CHIP, SellerSupportPage(), Thread(), Paginated, SupportTicket, T, TicketMessage, TicketStatus (+4 more)

### Community 49 - "EmployeeHeader.tsx"
Cohesion: 0.19
Nodes (13): EmployeeGuard(), EmployeeLayout(), PUBLIC, CartBadge(), CartBadgeProps, EmployeeFooter(), EmployeeHeader(), EmployeeTabBar() (+5 more)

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

### Community 54 - "lib/catalog.ts"
Cohesion: 0.25
Nodes (14): PageProps, ProductsPage(), AddToCartMini(), CartTarget, EMPLOYEE_CART, PUBLIC_CART, MoreProducts(), ProductCard() (+6 more)

### Community 55 - "@tanstack/react-query"
Cohesion: 0.23
Nodes (9): Field(), initials(), memberSince(), ProfilePage(), handleLogout(), STATUS_CHIP, EmployeeProfile, useEmployeeProfile() (+1 more)

### Community 56 - "companies/page.tsx"
Cohesion: 0.16
Nodes (16): AdminCompaniesPage(), blankForm(), CompaniesTable(), CompanyAvatar(), CompanyRow(), CreateCompanyModal(), CreateCompanyModalProps, ModelPill() (+8 more)

### Community 57 - "seller/userAuth.ts"
Cohesion: 0.23
Nodes (9): ForgotPasswordForm(), SellerForgotPasswordPage(), ResetPasswordForm(), SellerResetPasswordPage(), ApplyBody, T, useSellerForgotPassword(), useSellerLogin() (+1 more)

### Community 58 - "login-codes/page.tsx"
Cohesion: 0.39
Nodes (6): AdminLoginCodesPage(), fmtSent(), STATUS_CHIP, LoginCodeRow, LoginCodesPage, useAdminLoginCodes()

### Community 59 - "company/format.ts"
Cohesion: 0.42
Nodes (6): CompanyOrderDetailPage(), useCompanyOrder(), formatDate(), formatLakh(), initials(), parsePointsInput()

### Community 60 - "getSessionId"
Cohesion: 0.15
Nodes (18): apiBase(), authHeaders(), commitImportBatch(), downloadTemplate(), parseSheet(), previewImport(), uploadFolder(), importProductsCsv() (+10 more)

### Community 61 - "lib/auth.ts"
Cohesion: 0.24
Nodes (11): CompanyGuard(), CompanyLayout(), PUBLIC, CompanySidebar(), NAV, useCompanyAuth(), clearCookie(), emit() (+3 more)

### Community 62 - "inr"
Cohesion: 0.20
Nodes (14): AdminCustomerDetailPage(), handleSettle(), handleSettle(), AdminQuotationsPage(), AnalyticsCards(), QUOTATION_STATUSES, QuotationsTable(), SourceChip() (+6 more)

### Community 63 - "companies.ts"
Cohesion: 0.11
Nodes (26): AdminCompany, CompaniesListResponse, COMPANY_PRODUCTS_KEY(), CompanyCatalog, CompanyCatalogProduct, CompanyLogin, CompanyPrimaryContact, CompanyProduct (+18 more)

### Community 64 - "adminFetch"
Cohesion: 0.18
Nodes (13): EmployeesSection(), adminFetch(), adminUpload(), _nav, mockApiFetch, EMPLOYEES_KEY(), useBulkAllocateSelected(), useBulkInvite() (+5 more)

### Community 65 - "seller/payouts.ts"
Cohesion: 0.31
Nodes (8): inr(), PayoutsPage(), STATUS_CHIP, Paginated, Payout, T, useEarningsSummary(), usePayouts()

### Community 66 - "Per-surface changes"
Cohesion: 0.22
Nodes (9): 1. `components/employee/EmployeeHeader.tsx`, 2. `app/employee/page.tsx` (dashboard), 3. `app/employee/products/page.tsx`, 4. `app/employee/products/[slug]/page.tsx`, 6. `app/employee/checkout/page.tsx`, 7. Orders — `app/employee/orders/page.tsx` + `[orderId]/page.tsx`, 8. `app/employee/wallet/page.tsx`, 9. Auth pages ×4 — `login`, `activate`, `forgot-password`, `reset-password` (+1 more)

### Community 67 - "apiFetch"
Cohesion: 0.18
Nodes (12): SellerApplyPage(), SignupPage(), Props, apiFetch(), AuthResponse, useCompanyLogin(), CodePortal, isVerificationExpired() (+4 more)

### Community 68 - "performance.ts"
Cohesion: 0.36
Nodes (6): FUNNEL_TONE, inr(), SellerPerformancePage(), SellerPerformance, T, useSellerPerformance()

### Community 70 - "Supreme × Elate — Design System"
Cohesion: 0.20
Nodes (9): Animations (`--animate-*` tokens + keyframes in `globals.css`), Auth pages (applied pattern), Colors (`@theme` tokens → Tailwind utilities), Component patterns (canonical class strings — `components/employee/ui.ts`), Glass surface, Gradients, Radii & shadows, Supreme × Elate — Design System (+1 more)

### Community 73 - "lib/content.ts"
Cohesion: 0.29
Nodes (12): ClientCaseStudies(), ClientsPage(), Blog, BlogList, CaseStudy, ClientLogo, contentFetch(), getBlogBySlug() (+4 more)

### Community 76 - "generate/page.tsx"
Cohesion: 0.08
Nodes (28): ChargeRow, GenerateDocsPage(), GenerateInner(), inr(), Attribute, AttributeValue, CategoryItem, Filters() (+20 more)

### Community 77 - "seller/bulkImport.ts"
Cohesion: 0.29
Nodes (11): done(), uploadFolderWith(), uploadWithRetry(), worker(), apiBase(), authHeaders(), commitImportBatch(), parseSheet() (+3 more)

### Community 78 - "SupremeSection.tsx"
Cohesion: 0.29
Nodes (9): Icon(), IconGift(), IconProps, IconShield(), IconSupport(), IconTarget(), RESOURCES, STATS (+1 more)

### Community 79 - "EmployeeWalletPanel"
Cohesion: 0.31
Nodes (6): EmployeeWalletPanel(), EMPLOYEE_WALLET_KEY(), useCreditWallet(), useDebitWallet(), useEmployeeWallet(), useIssueCoupon()

### Community 80 - "File Structure"
Cohesion: 0.15
Nodes (15): AddButton(), floats, HomeHeroFloats(), stock(), File Structure, Task 11: Auth pages ×4 (login, activate, forgot-password, reset-password), Task 12: Final verification + graph update, Task 1: Shared UI constants module (+7 more)

### Community 81 - "authPages.test.tsx"
Cohesion: 0.18
Nodes (10): btn(), mockApi, verifyEmail(), btn(), emailInput(), mockApi, sendCode(), setup() (+2 more)

### Community 82 - "quotation.ts"
Cohesion: 0.23
Nodes (12): formatDate(), formatPrice(), QuotationHistoryPage(), emailQuotation(), GenerateQuotationBody, GenerateQuotationResult, getQuotationPdfUrl(), MyQuotationsResult (+4 more)

### Community 83 - "employee/orders/[orderId]/page.tsx"
Cohesion: 0.30
Nodes (11): fmt(), fmtDate(), isRetriable(), OrderDetailPage(), stepIndex(), STEPS, TerminalBanner(), Tracker() (+3 more)

### Community 84 - "PortalBrandingSection"
Cohesion: 0.20
Nodes (6): CompanyEditForm(), PortalBrandingSection(), COMPANY_KEY(), useStagePortalBranding(), useUpdateCompany(), useAdminProducts()

### Community 85 - "useAdminProfile"
Cohesion: 0.31
Nodes (7): AdminSettingsPage(), ChangePasswordSection(), fmtDate(), ProfileSection(), AdminProfile, useAdminChangePassword(), useAdminProfile()

### Community 86 - "employee/products/[slug]/page.tsx"
Cohesion: 0.31
Nodes (8): EmployeeProductPage(), PageProps, AddToCart(), AddToCartProps, AdminProductDetailResponse, ProductVariant, useEmployeeProduct(), useEmployeeRelated()

### Community 87 - "lib/userAuth.ts"
Cohesion: 0.29
Nodes (6): LoginForm(), LoginPage(), AuthResponse, LoginBody, SignupBody, useLogin()

### Community 88 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 89 - "DcNav.tsx"
Cohesion: 0.50
Nodes (4): DcNav(), items, MerchandisePortalMenu(), portals

## Knowledge Gaps
- **484 isolated node(s):** `jakarta`, `mono`, `metadata`, `stats`, `directors` (+479 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 571 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `companies/[id]/page.tsx`, `marketing/page.tsx`, `employee/orders/page.tsx`, `admin/dashboard.ts`, `StatusChip`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `categories/page.tsx`, `useConfirm`, `app/page.tsx`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `admin/careers/page.tsx`, `users/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `next`, `employee/userAuth.ts`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `employees/page.tsx`, `company/quotations/page.tsx`, `seller/submissions.ts`, `DcPhoto`, `QuotationCartView.tsx`, `app/layout.tsx`, `seller/products.ts`, `DcFooter`, `approvals/page.tsx`, `company/orders/page.tsx`, `ConfirmDialog.tsx`, `quotations/[id]/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `EmployeeHeader.tsx`, `catalog/products/page.tsx`, `points-proposals/page.tsx`, `admin/support/page.tsx`, `otp.ts`, `lib/catalog.ts`, `companies/page.tsx`, `seller/userAuth.ts`, `login-codes/page.tsx`, `company/format.ts`, `lib/auth.ts`, `inr`, `companies.ts`, `lib/content.ts`, `generate/page.tsx`, `File Structure`, `authPages.test.tsx`, `quotation.ts`, `employee/orders/[orderId]/page.tsx`, `useAdminProfile`, `employee/products/[slug]/page.tsx`, `DcNav.tsx`, `CsvImportButton.tsx`?**
  _High betweenness centrality (0.209) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `companies/[id]/page.tsx`, `employee/orders/page.tsx`, `StatusChip`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `useConfirm`, `app/page.tsx`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `lib/api.ts`, `reviews/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `employee/userAuth.ts`, `blogs/[id]/page.tsx`, `react`, `seller/submissions.ts`, `DcPhoto`, `QuotationCartView.tsx`, `app/layout.tsx`, `seller/products.ts`, `employee/cart.ts`, `DcFooter`, `company/orders/page.tsx`, `ui.ts`, `quotations/[id]/page.tsx`, `EmployeeHeader.tsx`, `catalog/products/page.tsx`, `lib/catalog.ts`, `@tanstack/react-query`, `companies/page.tsx`, `seller/userAuth.ts`, `company/format.ts`, `lib/auth.ts`, `inr`, `apiFetch`, `generate/page.tsx`, `SupremeSection.tsx`, `quotation.ts`, `employee/orders/[orderId]/page.tsx`, `useAdminProfile`, `employee/products/[slug]/page.tsx`, `lib/userAuth.ts`, `DcNav.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `marketing/page.tsx`, `employee/orders/page.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `useConfirm`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `admin/careers/page.tsx`, `users/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `employee/userAuth.ts`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `employees/page.tsx`, `company/quotations/page.tsx`, `react`, `seller/submissions.ts`, `QuotationCartView.tsx`, `app/layout.tsx`, `seller/products.ts`, `employee/cart.ts`, `approvals/page.tsx`, `company/orders/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `EmployeeHeader.tsx`, `catalog/products/page.tsx`, `points-proposals/page.tsx`, `admin/support/page.tsx`, `otp.ts`, `lib/catalog.ts`, `seller/userAuth.ts`, `login-codes/page.tsx`, `getSessionId`, `lib/auth.ts`, `companies.ts`, `seller/payouts.ts`, `apiFetch`, `performance.ts`, `generate/page.tsx`, `authPages.test.tsx`, `quotation.ts`, `employee/orders/[orderId]/page.tsx`, `useAdminProfile`, `employee/products/[slug]/page.tsx`, `lib/userAuth.ts`, `DcNav.tsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `jakarta`, `mono`, `metadata` to the rest of the system?**
  _484 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `companies/[id]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._
- **Should `marketing/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Should `admin/dashboard.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07591836734693877 - nodes in this community are weakly interconnected._