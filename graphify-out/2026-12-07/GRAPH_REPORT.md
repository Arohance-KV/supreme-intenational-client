# Graph Report - client  (2026-12-07)

## Corpus Check
- 267 files · ~186,825 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1798 nodes · 4864 edges · 96 communities (85 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03440d04`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- companies/[id]/page.tsx
- marketing/page.tsx
- BulkImportWizard.tsx
- admin/dashboard.ts
- StatusChip.tsx
- assignments/page.tsx
- StatusChip
- admin/products.ts
- checkout/page.tsx
- package.json
- Supreme International — Design System
- enquiries/page.tsx
- admin/payouts/page.tsx
- app/page.tsx
- useAuth
- admin/submissions/[id]/page.tsx
- enquiries.ts
- admin/orders.ts
- company/page.tsx
- getSessionId
- reviews/page.tsx
- admin/careers/page.tsx
- compilerOptions
- users/page.tsx
- AdminShell.tsx
- account/page.tsx
- seller/login/page.tsx
- next
- blogs/[id]/page.tsx
- taxonomy.ts
- coupons/page.tsx
- employee/catalog.ts
- employees/page.tsx
- company/quotations/page.tsx
- company/products/page.tsx
- SubmissionForm.tsx
- DcPhoto
- CartView
- seller/submissions.ts
- seller/products.ts
- admin/submissions/page.tsx
- DcFooter
- approvals/page.tsx
- company/orders/page.tsx
- QuotationCartView.tsx
- employee/page.tsx
- quotations/[id]/page.tsx
- CompanyCatalogSection
- seller/support.ts
- react
- categories/page.tsx
- useConfirm
- adminFetch
- otp.ts
- ProductCard
- CompanyLoginSection
- companies/page.tsx
- @tanstack/react-query
- login-codes/page.tsx
- company/format.ts
- lib/api.ts
- EmployeeHeader.tsx
- fmtDateTime
- companies.ts
- useCookieAuth
- seller/payouts.ts
- lib/catalog.ts
- authPages.test.tsx
- performance.ts
- Supreme × Elate — Design System
- lib/content.ts
- generate/page.tsx
- seller/bulkImport.ts
- wallet/page.tsx
- seller/userAuth.ts
- File Structure
- company/userAuth.ts
- useAdminProfile
- profile/page.tsx
- PortalBrandingSection.tsx
- SupremeSection.tsx
- apiFetch
- fmtDate
- README.md
- employee/cart.ts
- AGENTS.md
- jest.config.js
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `adminFetch()` - 164 edges
2. `apiFetch()` - 144 edges
3. `react` - 116 edges
4. `next` - 97 edges
5. `ApiError` - 88 edges
6. `@tanstack/react-query` - 77 edges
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

## Communities (96 total, 11 thin omitted)

### Community 0 - "companies/[id]/page.tsx"
Cohesion: 0.11
Nodes (24): AdminCompanyDetailPage(), Avatar(), BulkModal(), CardHeader(), CompanyDetailInner(), CompanyProductsSection(), EmployeesSection(), ModalShell() (+16 more)

### Community 1 - "marketing/page.tsx"
Cohesion: 0.13
Nodes (30): AdminCaseStudiesPage(), Draft, EMPTY, AdminClientsPage(), Draft, EMPTY, AdminMarketingPage(), Draft (+22 more)

### Community 2 - "BulkImportWizard.tsx"
Cohesion: 0.08
Nodes (31): BulkImportPreviewReport(), ImageEntry, BulkImportWizard(), goToPreview(), startCommit(), chunkByHandle(), getImportApi(), ImageEntry (+23 more)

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
Cohesion: 0.09
Nodes (46): actionLabel(), AddVariantForm(), AdminProductDetailPage(), AttributeValuePicker(), FlashSaleEditor(), ImageManager(), inr(), ProductEditForm() (+38 more)

### Community 8 - "checkout/page.tsx"
Cohesion: 0.07
Nodes (46): EmployeeCheckoutPage(), handleSubmit(), runCheckout(), Field(), FieldProps, INITIAL_ADDRESS, fmt(), fmtDate() (+38 more)

### Community 9 - "package.json"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, react, react-dom, @tanstack/react-query, devDependencies, eslint (+35 more)

### Community 10 - "Supreme International — Design System"
Cohesion: 0.08
Nodes (25): Ambient background, Badges / chips (pill, JetBrains Mono, 11px, weight 500), Brand, Buttons, Cards, Colors, Components, CSS custom properties (root `--` tokens) (+17 more)

### Community 11 - "enquiries/page.tsx"
Cohesion: 0.21
Nodes (16): AdminEnquiriesPage(), ContactLeadsList(), EnquiryList(), ErrorBanner(), NEXT_STATUS, Pager(), Skeleton(), STATUS_LABEL (+8 more)

### Community 12 - "admin/payouts/page.tsx"
Cohesion: 0.17
Nodes (20): AdminPayoutsPage(), DetailDrawer(), handleSettle(), DetailDrawerProps, PAYOUT_STATUSES, PayoutsTable(), RowSettleButton(), handleSettle() (+12 more)

### Community 13 - "app/page.tsx"
Cohesion: 0.16
Nodes (16): HomePage(), AddButton(), floats, HomeHeroFloats(), stock(), NavProductsMenu(), loadProducts(), openMenu() (+8 more)

### Community 14 - "useAuth"
Cohesion: 0.14
Nodes (22): formatDate(), formatPrice(), QuotationHistoryPage(), formatPrice(), QuotationPage(), useAuth(), emailQuotation(), GenerateQuotationBody (+14 more)

### Community 15 - "admin/submissions/[id]/page.tsx"
Cohesion: 0.14
Nodes (27): AdminSubmissionDetailPage(), AttributeReviewPanel(), CategoryReviewPanel(), ModeratePanel(), ResolveRow(), SubmissionDetailInner(), VariantsTable(), ATTR_REVIEW_KEY() (+19 more)

### Community 16 - "enquiries.ts"
Cohesion: 0.08
Nodes (29): AdminLeadsPage(), FOLLOW_UP_STATUSES, formatDate(), getErrorMessage(), LEAD_TYPES, LeadsTable(), LeadStatusCell(), handleChange() (+21 more)

### Community 17 - "admin/orders.ts"
Cohesion: 0.10
Nodes (28): AdminOrderDetailPage(), handleRefund(), handleStatusChange(), formatDate(), getErrorMessage(), inr(), NEXT_STATUSES, AdminOrdersPage() (+20 more)

### Community 18 - "company/page.tsx"
Cohesion: 0.14
Nodes (21): BrandLogoCard(), CHART_SUBTITLE, compact(), CompanyOverviewPage(), fmtBucket(), MONTHS, niceCeil(), RANGE_LABEL (+13 more)

### Community 19 - "getSessionId"
Cohesion: 0.17
Nodes (14): CareerDetailPage(), jakarta, mono, ApplyInput, JobOpening, useApplyToJob(), useJob(), CompanyProfile (+6 more)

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

### Community 26 - "seller/login/page.tsx"
Cohesion: 0.18
Nodes (30): AdminLoginPage(), CompanyLoginPage(), LoginForm(), EmployeeLoginPage(), LoginForm(), LoginForm(), LoginPage(), SellerApplyPage() (+22 more)

### Community 27 - "next"
Cohesion: 0.18
Nodes (16): ActivateForm(), ActivatePage(), ForgotPasswordForm(), ForgotPasswordPage(), ResetPasswordForm(), ResetPasswordPage(), eyebrow, glass (+8 more)

### Community 28 - "blogs/[id]/page.tsx"
Cohesion: 0.22
Nodes (16): AdminBlogEditorPage(), blankForm(), CreateBlogForm(), handleSubmit(), EditBlogForm(), handleSubmit(), joinTags(), parseTags() (+8 more)

### Community 29 - "taxonomy.ts"
Cohesion: 0.14
Nodes (25): AddValueForm(), AdminAttributesPage(), AttributeCard(), AttributesList(), CreateAttributeForm(), EditAttributeInline(), EditValueForm(), ValueChip() (+17 more)

### Community 30 - "coupons/page.tsx"
Cohesion: 0.17
Nodes (20): AdminCouponsPage(), blankForm(), CouponFormModal(), buildPayload(), handleSubmit(), CouponFormModalProps, CouponRow(), CouponsTable() (+12 more)

### Community 31 - "employee/catalog.ts"
Cohesion: 0.11
Nodes (25): EmployeeProductsPage(), toggleAttr(), toggleCat(), FilterSidebar(), Sheet(), SORT_OPTIONS, PortalAbout, PortalAnnouncement (+17 more)

### Community 32 - "employees/page.tsx"
Cohesion: 0.17
Nodes (25): AddEmployeeModal(), BulkPointsModal(), CompanyEmployeesPage(), employeeName(), EmployeeRow(), RequestPointsModal(), TopUpStepper(), AddEmployeeBody (+17 more)

### Community 33 - "company/quotations/page.tsx"
Cohesion: 0.12
Nodes (21): CompanyQuotationsPage(), EnquiryRow(), EnvelopeIcon(), RaiseEnquiryModal(), CompanyQuotation, CompanyQuotationContact, CompanyQuotationItem, CompanyQuotationsResult (+13 more)

### Community 34 - "company/products/page.tsx"
Cohesion: 0.20
Nodes (15): CompanyProductsPage(), PencilIcon(), ProductRow(), ProductThumbnail(), RequestProductsModal(), CompanyProduct, PatchProductBody, PatchProductResult (+7 more)

### Community 35 - "SubmissionForm.tsx"
Cohesion: 0.23
Nodes (16): NewSubmissionPage(), BulkVariantPanel(), Cat, CatAttr, emptyVariant(), LocalAttr, LocalVariant, norm() (+8 more)

### Community 36 - "DcPhoto"
Cohesion: 0.17
Nodes (14): BlogListPage(), fmt(), metadata, benefits, CareersPage(), heroPills, jakarta, mono (+6 more)

### Community 37 - "CartView"
Cohesion: 0.10
Nodes (21): CartView(), formatPrice(), Task 6: Shared CartView + employee cart wrapper, 1. `components/employee/EmployeeHeader.tsx`, 2. `app/employee/page.tsx` (dashboard), 3. `app/employee/products/page.tsx`, 4. `app/employee/products/[slug]/page.tsx`, 5. Cart — `app/employee/cart/page.tsx` + shared `components/CartView.tsx` (+13 more)

### Community 38 - "seller/submissions.ts"
Cohesion: 0.27
Nodes (11): SubmissionDetailPage(), DraftVariant, importSubmissionsCsv(), Paginated, Submission, T, useImportSubmissions(), useReviseSubmission() (+3 more)

### Community 39 - "seller/products.ts"
Cohesion: 0.22
Nodes (17): AddVariantForm(), ProductDetailPage(), VariantRow(), ProductRow(), SellerProductsPage(), Paginated, SellerProduct, SellerProductDetail (+9 more)

### Community 40 - "admin/submissions/page.tsx"
Cohesion: 0.36
Nodes (7): AdminSubmissionsPage(), SubmissionRow(), SubmissionsTable(), AdminSubmission, SUBMISSIONS_LIST_KEY(), SubmissionStatus, useSubmissions()

### Community 41 - "DcFooter"
Cohesion: 0.15
Nodes (15): AboutPage(), advantages, advTags, directors, jakarta, metadata, mono, stats (+7 more)

### Community 42 - "approvals/page.tsx"
Cohesion: 0.24
Nodes (14): actionChipLabel(), AdminApprovalsPage(), ApprovalChangePanel(), ApprovalRow(), ChangeFieldRow(), groupByType(), TYPE_LABEL, ApprovalChangeDetail (+6 more)

### Community 43 - "company/orders/page.tsx"
Cohesion: 0.21
Nodes (12): CompanyOrdersPage(), TABS, PageHeader(), buildQuery(), CompanyOrdersFilter, CompanyOrderSummary, exportCompanyOrdersCsv(), OrdersPage (+4 more)

### Community 44 - "QuotationCartView.tsx"
Cohesion: 0.22
Nodes (16): CartPage(), CartShell(), EmptyCart(), CartItemRow(), CartItemRowProps, formatPrice(), CartViewProps, secondaryBtn (+8 more)

### Community 45 - "employee/page.tsx"
Cohesion: 0.26
Nodes (11): EmployeeDashboard(), AnnouncementsSection(), CompanyAbout(), Block(), ContentBlocks(), FeaturedProducts(), PortalHero(), PromotionBanner() (+3 more)

### Community 46 - "quotations/[id]/page.tsx"
Cohesion: 0.27
Nodes (13): AdminQuotationDetailPage(), editedItems(), handleApprove(), handleSaveDraft(), handleStatusChange(), handleSubmitForApproval(), getErrorMessage(), QUOTATION_STATUSES (+5 more)

### Community 47 - "CompanyCatalogSection"
Cohesion: 0.29
Nodes (6): ComboAdd(), CompanyCatalogSection(), COMPANY_CATALOG_KEY(), useCompanyCatalog(), useUpdateCompanyCatalog(), useAdminProducts()

### Community 48 - "seller/support.ts"
Cohesion: 0.25
Nodes (12): CHIP, SellerSupportPage(), Thread(), Paginated, SupportTicket, T, TicketMessage, TicketStatus (+4 more)

### Community 49 - "react"
Cohesion: 0.11
Nodes (22): app_globals, geistMono, geistSans, jakarta, jbMono, metadata, RootLayout(), Providers() (+14 more)

### Community 50 - "categories/page.tsx"
Cohesion: 0.27
Nodes (11): AdminCategoriesPage(), CategoriesTable(), CategoryRow(), CreateCategoryForm(), EditCategoryRow(), AdminCategory, CreateCategoryBody, UpdateCategoryBody (+3 more)

### Community 51 - "useConfirm"
Cohesion: 0.17
Nodes (15): CompanyName(), PointsProposalsPage(), AlertOptions, ConfirmContext, ConfirmContextValue, ConfirmOptions, DialogState, Tone (+7 more)

### Community 52 - "adminFetch"
Cohesion: 0.26
Nodes (14): AdminSupportPage(), FILTERS, Thread(), adminFetch(), commitImportBatch(), previewImport(), AdminTicket, Paginated (+6 more)

### Community 53 - "otp.ts"
Cohesion: 0.33
Nodes (8): OtpModal(), OtpModalProps, RequestOtpBody, RequestOtpResult, useRequestOtp(), useVerifyOtp(), VerifyOtpBody, VerifyOtpResult

### Community 54 - "ProductCard"
Cohesion: 0.22
Nodes (15): PageProps, ProductsPage(), WishlistPage(), AddToCartMini(), CartTarget, EMPLOYEE_CART, PUBLIC_CART, MoreProducts() (+7 more)

### Community 55 - "CompanyLoginSection"
Cohesion: 0.50
Nodes (4): CompanyLoginSection(), COMPANY_LOGINS_KEY(), useCompanyLogins(), useCreateCompanyLogin()

### Community 56 - "companies/page.tsx"
Cohesion: 0.24
Nodes (10): AdminCompaniesPage(), blankForm(), CompaniesTable(), CompanyAvatar(), CompanyRow(), CreateCompanyModal(), CreateCompanyModalProps, ModelPill() (+2 more)

### Community 57 - "@tanstack/react-query"
Cohesion: 0.18
Nodes (13): SellerDashboardPage(), STATUS_LABEL, SubmissionsPage(), SellerBulkImportButton(), NOTE: this is intentionally distinct from components/company/StatCard.tsx,, StatCard(), SellerDashboard, T (+5 more)

### Community 58 - "login-codes/page.tsx"
Cohesion: 0.39
Nodes (6): AdminLoginCodesPage(), fmtSent(), STATUS_CHIP, LoginCodeRow, LoginCodesPage, useAdminLoginCodes()

### Community 59 - "company/format.ts"
Cohesion: 0.42
Nodes (6): CompanyOrderDetailPage(), useCompanyOrder(), formatDate(), formatLakh(), initials(), parsePointsInput()

### Community 60 - "lib/api.ts"
Cohesion: 0.14
Nodes (16): done(), _nav, mockApiFetch, apiBase(), authHeaders(), downloadTemplate(), parseSheet(), uploadFolder() (+8 more)

### Community 61 - "EmployeeHeader.tsx"
Cohesion: 0.20
Nodes (11): EmployeeGuard(), EmployeeLayout(), PUBLIC, CartBadge(), CartBadgeProps, EmployeeFooter(), EmployeeHeader(), EmployeeTabBar() (+3 more)

### Community 62 - "fmtDateTime"
Cohesion: 0.23
Nodes (11): AdminCustomerDetailPage(), AdminQuotationsPage(), AnalyticsCards(), QUOTATION_STATUSES, QuotationsTable(), SourceChip(), useCustomer(), QuotationStatus (+3 more)

### Community 63 - "companies.ts"
Cohesion: 0.11
Nodes (21): EmployeeWalletPanel(), CompaniesListResponse, CompanyCatalog, CompanyCatalogProduct, CompanyLogin, CompanyPrimaryContact, CompanyProduct, CompanyProductsResponse (+13 more)

### Community 64 - "useCookieAuth"
Cohesion: 0.22
Nodes (12): SellerLayout(), PUBLIC, SellerGuard(), NAV, PUBLIC, SellerSidebar(), clearCookie(), emit() (+4 more)

### Community 65 - "seller/payouts.ts"
Cohesion: 0.31
Nodes (8): inr(), PayoutsPage(), STATUS_CHIP, Paginated, Payout, T, useEarningsSummary(), usePayouts()

### Community 66 - "lib/catalog.ts"
Cohesion: 0.24
Nodes (12): generateMetadata(), PageProps, ProductPage(), TrackView(), TrackViewProps, catalogFetch(), CategoryAttribute, getBestsellers() (+4 more)

### Community 67 - "authPages.test.tsx"
Cohesion: 0.18
Nodes (10): btn(), mockApi, verifyEmail(), btn(), emailInput(), mockApi, sendCode(), setup() (+2 more)

### Community 68 - "performance.ts"
Cohesion: 0.36
Nodes (6): FUNNEL_TONE, inr(), SellerPerformancePage(), SellerPerformance, T, useSellerPerformance()

### Community 70 - "Supreme × Elate — Design System"
Cohesion: 0.20
Nodes (9): Animations (`--animate-*` tokens + keyframes in `globals.css`), Auth pages (applied pattern), Colors (`@theme` tokens → Tailwind utilities), Component patterns (canonical class strings — `components/employee/ui.ts`), Glass surface, Gradients, Radii & shadows, Supreme × Elate — Design System (+1 more)

### Community 73 - "lib/content.ts"
Cohesion: 0.27
Nodes (13): ClientCaseStudies(), rich(), ClientsPage(), Blog, BlogList, CaseStudy, ClientLogo, contentFetch() (+5 more)

### Community 76 - "generate/page.tsx"
Cohesion: 0.08
Nodes (30): ChargeRow, GenerateDocsPage(), GenerateInner(), inr(), Attribute, AttributeValue, CategoryItem, Filters() (+22 more)

### Community 77 - "seller/bulkImport.ts"
Cohesion: 0.42
Nodes (8): apiBase(), authHeaders(), commitImportBatch(), parseSheet(), postJson(), previewImport(), uploadFolder(), uploadSubmissionImage()

### Community 78 - "wallet/page.tsx"
Cohesion: 0.25
Nodes (12): FILTERS, formatDate(), inr(), isCredit(), SOURCE_LABEL, WalletPage(), Task 10: Wallet, LedgerEntry (+4 more)

### Community 79 - "seller/userAuth.ts"
Cohesion: 0.21
Nodes (10): ForgotPasswordForm(), SellerForgotPasswordPage(), ResetPasswordForm(), SellerResetPasswordPage(), ApplyBody, T, useSellerApply(), useSellerForgotPassword() (+2 more)

### Community 80 - "File Structure"
Cohesion: 0.17
Nodes (11): Employee Portal Redesign Implementation Plan, File Structure, Global Constraints, Self-Review, Task 11: Auth pages ×4 (login, activate, forgot-password, reset-password), Task 12: Final verification + graph update, Task 1: Shared UI constants module, Task 3: Dashboard → glass hero + quick links (+3 more)

### Community 81 - "company/userAuth.ts"
Cohesion: 0.28
Nodes (8): CompanyGuard(), CompanyLayout(), PUBLIC, CompanySidebar(), NAV, useCompanyAuth(), AuthResponse, useCompanyLogin()

### Community 82 - "useAdminProfile"
Cohesion: 0.31
Nodes (7): AdminSettingsPage(), ChangePasswordSection(), fmtDate(), ProfileSection(), AdminProfile, useAdminChangePassword(), useAdminProfile()

### Community 83 - "profile/page.tsx"
Cohesion: 0.29
Nodes (8): Field(), initials(), memberSince(), ProfilePage(), STATUS_CHIP, EmployeeProfile, useEmployeeProfile(), useForgotPassword()

### Community 84 - "PortalBrandingSection.tsx"
Cohesion: 0.15
Nodes (12): CompanyEditForm(), ImageUploadField(), PortalBrandingSection(), useDebounced(), AdminCompany, COMPANY_KEY(), COMPANY_PRODUCTS_KEY(), PortalStat (+4 more)

### Community 85 - "SupremeSection.tsx"
Cohesion: 0.29
Nodes (9): Icon(), IconGift(), IconProps, IconShield(), IconSupport(), IconTarget(), RESOURCES, STATS (+1 more)

### Community 86 - "apiFetch"
Cohesion: 0.21
Nodes (15): EmployeeProductPage(), PageProps, AddToCart(), AddToCartProps, Review, ReviewForm(), Reviews(), ReviewsProps (+7 more)

### Community 87 - "fmtDate"
Cohesion: 0.36
Nodes (7): AdminBlogsPage(), BlogRow(), BlogsTable(), BLOGS_LIST_KEY(), useBlogs(), useDeleteBlog(), fmtDate()

### Community 88 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 89 - "employee/cart.ts"
Cohesion: 0.39
Nodes (6): EmployeeCartPage(), handleLogout(), Task 2: EmployeeHeader → glass nav, KEY, useEmployeeCart(), useEmployeeCartMutations()

## Knowledge Gaps
- **485 isolated node(s):** `jakarta`, `mono`, `metadata`, `stats`, `directors` (+480 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 572 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `companies/[id]/page.tsx`, `marketing/page.tsx`, `BulkImportWizard.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `StatusChip`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `enquiries/page.tsx`, `admin/payouts/page.tsx`, `app/page.tsx`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `getSessionId`, `reviews/page.tsx`, `admin/careers/page.tsx`, `users/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `seller/login/page.tsx`, `next`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `employees/page.tsx`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `DcPhoto`, `seller/submissions.ts`, `seller/products.ts`, `admin/submissions/page.tsx`, `DcFooter`, `approvals/page.tsx`, `company/orders/page.tsx`, `QuotationCartView.tsx`, `quotations/[id]/page.tsx`, `seller/support.ts`, `categories/page.tsx`, `useConfirm`, `adminFetch`, `otp.ts`, `ProductCard`, `companies/page.tsx`, `@tanstack/react-query`, `login-codes/page.tsx`, `company/format.ts`, `lib/api.ts`, `EmployeeHeader.tsx`, `fmtDateTime`, `useCookieAuth`, `lib/catalog.ts`, `authPages.test.tsx`, `lib/content.ts`, `generate/page.tsx`, `wallet/page.tsx`, `seller/userAuth.ts`, `company/userAuth.ts`, `useAdminProfile`, `PortalBrandingSection.tsx`, `apiFetch`, `fmtDate`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `companies/[id]/page.tsx`, `StatusChip`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `admin/payouts/page.tsx`, `app/page.tsx`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `getSessionId`, `reviews/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `seller/login/page.tsx`, `blogs/[id]/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `DcPhoto`, `seller/submissions.ts`, `seller/products.ts`, `admin/submissions/page.tsx`, `DcFooter`, `company/orders/page.tsx`, `QuotationCartView.tsx`, `employee/page.tsx`, `quotations/[id]/page.tsx`, `react`, `ProductCard`, `companies/page.tsx`, `@tanstack/react-query`, `company/format.ts`, `EmployeeHeader.tsx`, `fmtDateTime`, `useCookieAuth`, `lib/catalog.ts`, `generate/page.tsx`, `seller/userAuth.ts`, `company/userAuth.ts`, `useAdminProfile`, `profile/page.tsx`, `SupremeSection.tsx`, `apiFetch`, `fmtDate`, `employee/cart.ts`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `marketing/page.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `StatusChip`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `admin/payouts/page.tsx`, `useAuth`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `getSessionId`, `reviews/page.tsx`, `admin/careers/page.tsx`, `users/page.tsx`, `AdminShell.tsx`, `account/page.tsx`, `seller/login/page.tsx`, `next`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `employees/page.tsx`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `seller/submissions.ts`, `seller/products.ts`, `approvals/page.tsx`, `company/orders/page.tsx`, `QuotationCartView.tsx`, `seller/support.ts`, `react`, `useConfirm`, `adminFetch`, `otp.ts`, `ProductCard`, `login-codes/page.tsx`, `EmployeeHeader.tsx`, `companies.ts`, `useCookieAuth`, `seller/payouts.ts`, `authPages.test.tsx`, `performance.ts`, `generate/page.tsx`, `wallet/page.tsx`, `seller/userAuth.ts`, `company/userAuth.ts`, `useAdminProfile`, `profile/page.tsx`, `apiFetch`, `employee/cart.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `jakarta`, `mono`, `metadata` to the rest of the system?**
  _485 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `companies/[id]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `marketing/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Should `BulkImportWizard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08076923076923077 - nodes in this community are weakly interconnected._