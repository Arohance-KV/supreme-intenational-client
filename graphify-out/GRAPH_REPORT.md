# Graph Report - client  (2026-11-23)

## Corpus Check
- 259 files · ~183,531 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1756 nodes · 4728 edges · 88 communities (76 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b24214e2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- companies.ts
- admin/careers/page.tsx
- checkout/page.tsx
- admin/dashboard.ts
- StatusChip
- assignments/page.tsx
- sellers/[id]/page.tsx
- admin/products.ts
- useAuth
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
- employee/products/[slug]/page.tsx
- compilerOptions
- adminFetch
- AdminShell.tsx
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
- SubmissionForm.tsx
- enquiries/page.tsx
- QuotationCartView.tsx
- ConfirmDialog.tsx
- seller/products.ts
- CartView
- DcFooter
- approvals/page.tsx
- company/orders/page.tsx
- importMapping.ts
- customers.ts
- quotations/[id]/page.tsx
- wallet/page.tsx
- seller/support.ts
- EmployeeHeader.tsx
- catalog/products/page.tsx
- useConfirm
- admin/support/page.tsx
- otp.ts
- company/userAuth.ts
- @tanstack/react-query
- seller/submissions.ts
- seller/userAuth.ts
- lib/careers.ts
- company/format.ts
- admin/bulkImport.ts
- SellerSidebar.tsx
- admin/quotations/page.tsx
- PortalBrandingSection.tsx
- ProductCard
- seller/payouts.ts
- Per-surface changes
- employee/cart.ts
- performance.ts
- Supreme × Elate — Design System
- lib/content.ts
- generate/page.tsx
- getSessionId
- File Structure
- DcPhoto
- README.md
- next.config.ts
- AGENTS.md
- jest.config.js
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `adminFetch()` - 162 edges
2. `apiFetch()` - 139 edges
3. `react` - 113 edges
4. `next` - 97 edges
5. `ApiError` - 84 edges
6. `@tanstack/react-query` - 73 edges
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

## Communities (88 total, 12 thin omitted)

### Community 0 - "companies.ts"
Cohesion: 0.06
Nodes (56): AdminCompanyDetailPage(), Avatar(), BulkModal(), CardHeader(), ComboAdd(), CompanyCatalogSection(), CompanyDetailInner(), CompanyLoginSection() (+48 more)

### Community 1 - "admin/careers/page.tsx"
Cohesion: 0.07
Nodes (53): AdminCareersPage(), APP_STATUSES, AppDraft, ApplicationsTab(), ApplicationStatusCell(), EMPTY_APP, EMPTY_OPENING, errMsg() (+45 more)

### Community 2 - "checkout/page.tsx"
Cohesion: 0.07
Nodes (46): EmployeeCheckoutPage(), handleSubmit(), runCheckout(), Field(), FieldProps, INITIAL_ADDRESS, fmt(), fmtDate() (+38 more)

### Community 3 - "admin/dashboard.ts"
Cohesion: 0.08
Nodes (46): AdminAnalyticsPage(), ErrorBanner(), inr(), Kpi(), Section(), Skeleton(), Value(), ACTIVITY_ICON (+38 more)

### Community 4 - "StatusChip"
Cohesion: 0.15
Nodes (15): AdminSubmissionsPage(), SubmissionRow(), SubmissionsTable(), ADMIN_MAP, COMPANY_STATUS_VARIANT, COMPANY_VARIANT_CLASS, CompanyVariant, EMPLOYEE_MAP (+7 more)

### Community 5 - "assignments/page.tsx"
Cohesion: 0.09
Nodes (36): ACTION_COPY, AdminAssignmentsPage(), B2BActions(), B2BAssignment, B2BCustomerInfo(), B2BUserCard(), B2BUserRow(), CompanyCard() (+28 more)

### Community 6 - "sellers/[id]/page.tsx"
Cohesion: 0.10
Nodes (32): AdminSellerDetailPage(), allowedTransitions(), SellerDetailInner(), SellerEditForm(), SellerPerformancePanel(), SellerProductsSection(), SellerStatusPanel(), AdminSellersPage() (+24 more)

### Community 7 - "admin/products.ts"
Cohesion: 0.14
Nodes (31): actionLabel(), AddVariantForm(), AdminProductDetailPage(), AttributeValuePicker(), FlashSaleEditor(), ImageManager(), inr(), ProductEditForm() (+23 more)

### Community 8 - "useAuth"
Cohesion: 0.15
Nodes (20): formatPrice(), QuotationPage(), DcNav(), items, MerchandisePortalMenu(), portals, useAuth(), useCart() (+12 more)

### Community 9 - "package.json"
Cohesion: 0.05
Nodes (40): eslintConfig, dependencies, next, react, react-dom, @tanstack/react-query, devDependencies, eslint (+32 more)

### Community 10 - "Supreme International — Design System"
Cohesion: 0.08
Nodes (25): Ambient background, Badges / chips (pill, JetBrains Mono, 11px, weight 500), Brand, Buttons, Cards, Colors, Components, CSS custom properties (root `--` tokens) (+17 more)

### Community 11 - "taxonomy.ts"
Cohesion: 0.11
Nodes (33): AddValueForm(), AdminAttributesPage(), AttributeCard(), AttributesList(), CreateAttributeForm(), EditAttributeInline(), EditValueForm(), ValueChip() (+25 more)

### Community 12 - "admin/payouts/page.tsx"
Cohesion: 0.15
Nodes (23): AdminCustomerDetailPage(), AdminPayoutsPage(), DetailDrawer(), handleSettle(), DetailDrawerProps, PAYOUT_STATUSES, PayoutsTable(), RowSettleButton() (+15 more)

### Community 13 - "app/page.tsx"
Cohesion: 0.19
Nodes (13): HomePage(), NavProductsMenu(), loadProducts(), openMenu(), selectCategory(), _productsCache, ScrollRow(), Brand() (+5 more)

### Community 14 - "lib/catalog.ts"
Cohesion: 0.16
Nodes (18): generateMetadata(), PageProps, ProductPage(), Review, ReviewForm(), Reviews(), ReviewsProps, ReviewsResponse (+10 more)

### Community 15 - "admin/submissions/[id]/page.tsx"
Cohesion: 0.12
Nodes (31): AdminSubmissionDetailPage(), AttributeReviewPanel(), CategoryReviewPanel(), ModeratePanel(), ResolveRow(), SubmissionDetailInner(), VariantsTable(), AdminSubmission (+23 more)

### Community 16 - "enquiries.ts"
Cohesion: 0.08
Nodes (29): AdminLeadsPage(), FOLLOW_UP_STATUSES, formatDate(), getErrorMessage(), LEAD_TYPES, LeadsTable(), LeadStatusCell(), handleChange() (+21 more)

### Community 17 - "admin/orders.ts"
Cohesion: 0.10
Nodes (28): AdminOrderDetailPage(), handleRefund(), handleStatusChange(), formatDate(), getErrorMessage(), inr(), NEXT_STATUSES, AdminOrdersPage() (+20 more)

### Community 18 - "company/page.tsx"
Cohesion: 0.11
Nodes (26): BrandLogoCard(), CHART_SUBTITLE, compact(), CompanyOverviewPage(), fmtBucket(), MONTHS, niceCeil(), RANGE_LABEL (+18 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.18
Nodes (7): _nav, mockApiFetch, ImportResult, mockAdminFetch, mockApiFetch, ApiError, ApiFetchOptions

### Community 20 - "reviews/page.tsx"
Cohesion: 0.13
Nodes (24): AdminReviewsPage(), blankCreateForm(), CreateReviewModal(), CreateReviewModalProps, getAuthorName(), getProductName(), Pagination(), PaginationProps (+16 more)

### Community 21 - "employee/products/[slug]/page.tsx"
Cohesion: 0.31
Nodes (8): EmployeeProductPage(), PageProps, AddToCart(), AddToCartProps, AdminProductDetailResponse, ProductVariant, useEmployeeProduct(), useEmployeeRelated()

### Community 22 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 23 - "adminFetch"
Cohesion: 0.16
Nodes (23): AdminSettingsPage(), ChangePasswordSection(), fmtDate(), ProfileSection(), AdminUsersPage(), Draft, EMPTY, fmtDate() (+15 more)

### Community 24 - "AdminShell.tsx"
Cohesion: 0.13
Nodes (23): AdminLayout(), PUBLIC, AdminGuard(), noopSubscribe(), PUBLIC, AdminShell(), ICON, isNavItem() (+15 more)

### Community 25 - "account/page.tsx"
Cohesion: 0.11
Nodes (30): AccountPage(), CAT_HEADS, Catalogue, Empty(), formatDate(), formatINR(), initials(), Profile (+22 more)

### Community 26 - "react"
Cohesion: 0.24
Nodes (20): AdminLoginPage(), CompanyLoginPage(), LoginForm(), LoginForm(), LoginPage(), SellerApplyPage(), SellerLoginPage(), STATUS_MSG (+12 more)

### Community 27 - "next"
Cohesion: 0.17
Nodes (19): ActivateForm(), ActivatePage(), ForgotPasswordForm(), ForgotPasswordPage(), EmployeeLoginPage(), LoginForm(), SORT_OPTIONS, ResetPasswordForm() (+11 more)

### Community 28 - "blogs/[id]/page.tsx"
Cohesion: 0.15
Nodes (22): AdminBlogEditorPage(), blankForm(), CreateBlogForm(), handleSubmit(), EditBlogForm(), handleSubmit(), joinTags(), parseTags() (+14 more)

### Community 29 - "BulkImportWizard.tsx"
Cohesion: 0.11
Nodes (18): BulkImportPreviewReport(), ImageEntry, BulkImportWizard(), goToPreview(), startCommit(), chunkByHandle(), getImportApi(), ImageEntry (+10 more)

### Community 30 - "coupons/page.tsx"
Cohesion: 0.17
Nodes (20): AdminCouponsPage(), blankForm(), CouponFormModal(), buildPayload(), handleSubmit(), CouponFormModalProps, CouponRow(), CouponsTable() (+12 more)

### Community 31 - "employee/catalog.ts"
Cohesion: 0.07
Nodes (43): EmployeeDashboard(), EmployeeProductsPage(), toggleAttr(), toggleCat(), FilterSidebar(), Sheet(), AnnouncementsSection(), CompanyAbout() (+35 more)

### Community 32 - "apiFetch"
Cohesion: 0.18
Nodes (26): AddEmployeeModal(), BulkPointsModal(), CompanyEmployeesPage(), employeeName(), EmployeeRow(), RequestPointsModal(), TopUpStepper(), apiFetch() (+18 more)

### Community 33 - "company/quotations/page.tsx"
Cohesion: 0.12
Nodes (21): CompanyQuotationsPage(), EnquiryRow(), EnvelopeIcon(), RaiseEnquiryModal(), CompanyQuotation, CompanyQuotationContact, CompanyQuotationItem, CompanyQuotationsResult (+13 more)

### Community 34 - "company/products/page.tsx"
Cohesion: 0.19
Nodes (16): CompanyProductsPage(), PencilIcon(), ProductRow(), ProductThumbnail(), RequestProductsModal(), CompanyProduct, PatchProductBody, PatchProductResult (+8 more)

### Community 35 - "SubmissionForm.tsx"
Cohesion: 0.23
Nodes (16): NewSubmissionPage(), BulkVariantPanel(), Cat, CatAttr, emptyVariant(), LocalAttr, LocalVariant, norm() (+8 more)

### Community 36 - "enquiries/page.tsx"
Cohesion: 0.21
Nodes (16): AdminEnquiriesPage(), ContactLeadsList(), EnquiryList(), ErrorBanner(), NEXT_STATUS, Pager(), Skeleton(), STATUS_LABEL (+8 more)

### Community 37 - "QuotationCartView.tsx"
Cohesion: 0.25
Nodes (14): CartPage(), CartShell(), EmptyCart(), CartItemRow(), CartItemRowProps, formatPrice(), CartViewProps, B2B_LOCK_CODES (+6 more)

### Community 38 - "ConfirmDialog.tsx"
Cohesion: 0.11
Nodes (22): app_globals, geistMono, geistSans, jakarta, jbMono, metadata, RootLayout(), Providers() (+14 more)

### Community 39 - "seller/products.ts"
Cohesion: 0.11
Nodes (29): SellerDashboardPage(), STATUS_LABEL, AddVariantForm(), ProductDetailPage(), VariantRow(), ProductRow(), SellerProductsPage(), SubmissionsPage() (+21 more)

### Community 40 - "CartView"
Cohesion: 0.12
Nodes (15): CartView(), formatPrice(), Employee Portal Redesign Implementation Plan, Global Constraints, Self-Review, Task 6: Shared CartView + employee cart wrapper, 5. Cart — `app/employee/cart/page.tsx` + shared `components/CartView.tsx`, Constraints (project rules) (+7 more)

### Community 41 - "DcFooter"
Cohesion: 0.16
Nodes (13): AboutPage(), advantages, advTags, directors, jakarta, metadata, mono, stats (+5 more)

### Community 42 - "approvals/page.tsx"
Cohesion: 0.24
Nodes (14): actionChipLabel(), AdminApprovalsPage(), ApprovalChangePanel(), ApprovalRow(), ChangeFieldRow(), groupByType(), TYPE_LABEL, ApprovalChangeDetail (+6 more)

### Community 43 - "company/orders/page.tsx"
Cohesion: 0.21
Nodes (12): CompanyOrdersPage(), TABS, PageHeader(), buildQuery(), CompanyOrdersFilter, CompanyOrderSummary, exportCompanyOrdersCsv(), OrdersPage (+4 more)

### Community 44 - "importMapping.ts"
Cohesion: 0.21
Nodes (13): ATTRIBUTE_SYNONYMS, buildTargets(), IGNORE_TARGET, levenshtein(), MapTarget, matchOne(), NEW_ATTRIBUTE_KEY, NEW_ATTRIBUTE_TARGET (+5 more)

### Community 45 - "customers.ts"
Cohesion: 0.20
Nodes (12): AdminCustomersPage(), Filter, FILTERS, initials(), TYPE_STYLE, AdminCustomer, CustomerAccountType, CustomerCatalogue (+4 more)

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
Nodes (12): EmployeeGuard(), EmployeeLayout(), PUBLIC, CartBadge(), CartBadgeProps, EmployeeFooter(), EmployeeHeader(), EmployeeTabBar() (+4 more)

### Community 50 - "catalog/products/page.tsx"
Cohesion: 0.21
Nodes (13): AdminProductsPage(), inr(), ProductRow(), ProductsTable(), CreateProductModal(), clampGst(), GstRateInput(), CreateProductBody (+5 more)

### Community 51 - "useConfirm"
Cohesion: 0.33
Nodes (9): CompanyName(), PointsProposalsPage(), useConfirm(), useCompany(), AdminPointsProposal, DecideProposalBody, PROPOSALS_KEY, useDecideProposal() (+1 more)

### Community 52 - "admin/support/page.tsx"
Cohesion: 0.31
Nodes (11): AdminSupportPage(), FILTERS, Thread(), AdminTicket, Paginated, TicketStatus, useAdminClose(), useAdminReply() (+3 more)

### Community 53 - "otp.ts"
Cohesion: 0.33
Nodes (8): OtpModal(), OtpModalProps, RequestOtpBody, RequestOtpResult, useRequestOtp(), useVerifyOtp(), VerifyOtpBody, VerifyOtpResult

### Community 54 - "company/userAuth.ts"
Cohesion: 0.28
Nodes (8): CompanyGuard(), CompanyLayout(), PUBLIC, CompanySidebar(), NAV, useCompanyAuth(), AuthResponse, useCompanyLogin()

### Community 55 - "@tanstack/react-query"
Cohesion: 0.24
Nodes (9): Field(), initials(), memberSince(), ProfilePage(), STATUS_CHIP, EmployeeProfile, useEmployeeProfile(), useForgotPassword() (+1 more)

### Community 56 - "seller/submissions.ts"
Cohesion: 0.27
Nodes (11): SubmissionDetailPage(), DraftVariant, importSubmissionsCsv(), Paginated, Submission, T, useImportSubmissions(), useReviseSubmission() (+3 more)

### Community 57 - "seller/userAuth.ts"
Cohesion: 0.26
Nodes (8): ForgotPasswordForm(), SellerForgotPasswordPage(), ResetPasswordForm(), SellerResetPasswordPage(), ApplyBody, T, useSellerForgotPassword(), useSellerResetPassword()

### Community 58 - "lib/careers.ts"
Cohesion: 0.33
Nodes (7): CareerDetailPage(), jakarta, mono, ApplyInput, JobOpening, useApplyToJob(), useJob()

### Community 59 - "company/format.ts"
Cohesion: 0.42
Nodes (6): CompanyOrderDetailPage(), useCompanyOrder(), formatDate(), formatLakh(), initials(), parsePointsInput()

### Community 60 - "admin/bulkImport.ts"
Cohesion: 0.26
Nodes (11): done(), apiBase(), authHeaders(), commitImportBatch(), downloadTemplate(), parseSheet(), previewImport(), uploadFolder() (+3 more)

### Community 61 - "SellerSidebar.tsx"
Cohesion: 0.35
Nodes (7): SellerLayout(), PUBLIC, SellerGuard(), NAV, PUBLIC, SellerSidebar(), useSellerAuth()

### Community 62 - "admin/quotations/page.tsx"
Cohesion: 0.31
Nodes (8): AdminQuotationsPage(), AnalyticsCards(), QUOTATION_STATUSES, QuotationsTable(), SourceChip(), QuotationStatus, useQuotationAnalytics(), useQuotations()

### Community 63 - "PortalBrandingSection.tsx"
Cohesion: 0.14
Nodes (13): CompanyEditForm(), ImageUploadField(), PortalBrandingSection(), useDebounced(), AdminCompany, COMPANY_KEY(), PortalStat, useStagePortalBranding() (+5 more)

### Community 64 - "ProductCard"
Cohesion: 0.22
Nodes (15): PageProps, ProductsPage(), WishlistPage(), AddToCartMini(), CartTarget, EMPLOYEE_CART, PUBLIC_CART, MoreProducts() (+7 more)

### Community 65 - "seller/payouts.ts"
Cohesion: 0.31
Nodes (8): inr(), PayoutsPage(), STATUS_CHIP, Paginated, Payout, T, useEarningsSummary(), usePayouts()

### Community 66 - "Per-surface changes"
Cohesion: 0.22
Nodes (9): 1. `components/employee/EmployeeHeader.tsx`, 2. `app/employee/page.tsx` (dashboard), 3. `app/employee/products/page.tsx`, 4. `app/employee/products/[slug]/page.tsx`, 6. `app/employee/checkout/page.tsx`, 7. Orders — `app/employee/orders/page.tsx` + `[orderId]/page.tsx`, 8. `app/employee/wallet/page.tsx`, 9. Auth pages ×4 — `login`, `activate`, `forgot-password`, `reset-password` (+1 more)

### Community 67 - "employee/cart.ts"
Cohesion: 0.39
Nodes (6): EmployeeCartPage(), handleLogout(), Task 2: EmployeeHeader → glass nav, KEY, useEmployeeCart(), useEmployeeCartMutations()

### Community 68 - "performance.ts"
Cohesion: 0.36
Nodes (6): FUNNEL_TONE, inr(), SellerPerformancePage(), SellerPerformance, T, useSellerPerformance()

### Community 70 - "Supreme × Elate — Design System"
Cohesion: 0.20
Nodes (9): Animations (`--animate-*` tokens + keyframes in `globals.css`), Auth pages (applied pattern), Colors (`@theme` tokens → Tailwind utilities), Component patterns (canonical class strings — `components/employee/ui.ts`), Glass surface, Gradients, Radii & shadows, Supreme × Elate — Design System (+1 more)

### Community 73 - "lib/content.ts"
Cohesion: 0.24
Nodes (13): BlogPostPage(), fmt(), ClientCaseStudies(), ClientsPage(), Blog, BlogList, CaseStudy, ClientLogo (+5 more)

### Community 76 - "generate/page.tsx"
Cohesion: 0.08
Nodes (28): ChargeRow, GenerateDocsPage(), GenerateInner(), inr(), Attribute, AttributeValue, CategoryItem, Filters() (+20 more)

### Community 77 - "getSessionId"
Cohesion: 0.31
Nodes (10): apiBase(), authHeaders(), commitImportBatch(), parseSheet(), postJson(), previewImport(), uploadFolder(), uploadSubmissionImage() (+2 more)

### Community 80 - "File Structure"
Cohesion: 0.19
Nodes (12): AddButton(), floats, HomeHeroFloats(), stock(), File Structure, Task 11: Auth pages ×4 (login, activate, forgot-password, reset-password), Task 12: Final verification + graph update, Task 1: Shared UI constants module (+4 more)

### Community 87 - "DcPhoto"
Cohesion: 0.16
Nodes (15): BlogListPage(), fmt(), metadata, benefits, CareersPage(), heroPills, jakarta, mono (+7 more)

### Community 88 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **476 isolated node(s):** `jakarta`, `mono`, `metadata`, `stats`, `directors` (+471 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 561 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `companies.ts`, `admin/careers/page.tsx`, `checkout/page.tsx`, `admin/dashboard.ts`, `StatusChip`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `useAuth`, `package.json`, `taxonomy.ts`, `admin/payouts/page.tsx`, `app/page.tsx`, `lib/catalog.ts`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `employee/products/[slug]/page.tsx`, `adminFetch`, `AdminShell.tsx`, `account/page.tsx`, `next`, `blogs/[id]/page.tsx`, `BulkImportWizard.tsx`, `coupons/page.tsx`, `apiFetch`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `enquiries/page.tsx`, `QuotationCartView.tsx`, `ConfirmDialog.tsx`, `seller/products.ts`, `DcFooter`, `approvals/page.tsx`, `company/orders/page.tsx`, `customers.ts`, `quotations/[id]/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `EmployeeHeader.tsx`, `catalog/products/page.tsx`, `useConfirm`, `admin/support/page.tsx`, `otp.ts`, `company/userAuth.ts`, `seller/submissions.ts`, `seller/userAuth.ts`, `lib/careers.ts`, `company/format.ts`, `SellerSidebar.tsx`, `admin/quotations/page.tsx`, `PortalBrandingSection.tsx`, `ProductCard`, `lib/content.ts`, `generate/page.tsx`, `File Structure`, `DcPhoto`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `companies.ts`, `checkout/page.tsx`, `StatusChip`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `useAuth`, `package.json`, `admin/payouts/page.tsx`, `app/page.tsx`, `lib/catalog.ts`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `employee/products/[slug]/page.tsx`, `adminFetch`, `AdminShell.tsx`, `account/page.tsx`, `react`, `blogs/[id]/page.tsx`, `employee/catalog.ts`, `company/products/page.tsx`, `SubmissionForm.tsx`, `QuotationCartView.tsx`, `ConfirmDialog.tsx`, `seller/products.ts`, `DcFooter`, `company/orders/page.tsx`, `customers.ts`, `quotations/[id]/page.tsx`, `EmployeeHeader.tsx`, `catalog/products/page.tsx`, `company/userAuth.ts`, `@tanstack/react-query`, `seller/submissions.ts`, `seller/userAuth.ts`, `lib/careers.ts`, `company/format.ts`, `SellerSidebar.tsx`, `admin/quotations/page.tsx`, `ProductCard`, `employee/cart.ts`, `lib/content.ts`, `generate/page.tsx`, `DcPhoto`, `next.config.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Why does `apiFetch()` connect `apiFetch` to `companies.ts`, `checkout/page.tsx`, `useAuth`, `taxonomy.ts`, `lib/catalog.ts`, `company/page.tsx`, `lib/api.ts`, `employee/products/[slug]/page.tsx`, `adminFetch`, `account/page.tsx`, `react`, `next`, `employee/catalog.ts`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `QuotationCartView.tsx`, `ConfirmDialog.tsx`, `seller/products.ts`, `company/orders/page.tsx`, `wallet/page.tsx`, `seller/support.ts`, `otp.ts`, `company/userAuth.ts`, `@tanstack/react-query`, `seller/submissions.ts`, `seller/userAuth.ts`, `lib/careers.ts`, `company/format.ts`, `ProductCard`, `seller/payouts.ts`, `employee/cart.ts`, `performance.ts`, `generate/page.tsx`, `getSessionId`, `DcPhoto`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **What connects `jakarta`, `mono`, `metadata` to the rest of the system?**
  _476 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `companies.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05875251509054326 - nodes in this community are weakly interconnected._
- **Should `admin/careers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07288135593220339 - nodes in this community are weakly interconnected._
- **Should `checkout/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06708595387840671 - nodes in this community are weakly interconnected._