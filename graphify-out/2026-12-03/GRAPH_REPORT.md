# Graph Report - client  (2026-12-03)

## Corpus Check
- 267 files · ~186,391 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1797 nodes · 4859 edges · 83 communities (72 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f811f86f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- companies/[id]/page.tsx
- marketing/page.tsx
- BulkImportWizard.tsx
- admin/dashboard.ts
- StatusChip.tsx
- assignments/page.tsx
- sellers/[id]/page.tsx
- admin/products.ts
- checkout/page.tsx
- package.json
- Supreme International — Design System
- enquiries/page.tsx
- admin/payouts/page.tsx
- app/page.tsx
- importMapping.ts
- admin/submissions/[id]/page.tsx
- enquiries.ts
- admin/orders.ts
- company/page.tsx
- lib/api.ts
- reviews/page.tsx
- adminFetch
- compilerOptions
- users/page.tsx
- useAdminProfile
- account/page.tsx
- react
- leads/page.tsx
- blogs/[id]/page.tsx
- taxonomy.ts
- coupons/page.tsx
- employee/catalog.ts
- apiFetch
- company/quotations/page.tsx
- company/products/page.tsx
- SubmissionForm.tsx
- app/products/[slug]/page.tsx
- QuotationCartView.tsx
- seller/submissions.ts
- seller/products.ts
- fmtDate
- about/page.tsx
- approvals/page.tsx
- StatusChip
- ConfirmDialog.tsx
- ui.ts
- quotations/[id]/page.tsx
- CompanyCatalogSection
- seller/support.ts
- @tanstack/react-query
- CreateProductModal.tsx
- useConfirm
- admin/support/page.tsx
- otp.ts
- lib/catalog.ts
- CompanyLoginSection
- companies/page.tsx
- admin/api.ts
- company/format.ts
- admin/bulkImport.ts
- admin/quotations/page.tsx
- companies.ts
- seller/payouts.ts
- performance.ts
- Supreme × Elate — Design System
- DcFooter
- generate/page.tsx
- seller/bulkImport.ts
- File Structure
- PortalBrandingSection.tsx
- employee/products/[slug]/page.tsx
- README.md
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
- `Task 6: Shared CartView + employee cart wrapper` --references--> `CartView()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → components/CartView.tsx
- `Task 4: Products list chrome` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/plans/2026-07-06-employee-portal-redesign.md → components/ProductCard.tsx
- `2. `app/employee/page.tsx` (dashboard)` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/ProductCard.tsx
- `3. `app/employee/products/page.tsx`` --references--> `ProductCard()`  [INFERRED]
  docs/superpowers/specs/2026-07-06-employee-portal-redesign-design.md → components/ProductCard.tsx

## Import Cycles
- None detected.

## Communities (83 total, 11 thin omitted)

### Community 0 - "companies/[id]/page.tsx"
Cohesion: 0.11
Nodes (24): AdminCompanyDetailPage(), Avatar(), BulkModal(), CardHeader(), CompanyDetailInner(), CompanyProductsSection(), EmployeesSection(), ModalShell() (+16 more)

### Community 1 - "marketing/page.tsx"
Cohesion: 0.13
Nodes (30): AdminCaseStudiesPage(), Draft, EMPTY, AdminClientsPage(), Draft, EMPTY, AdminMarketingPage(), Draft (+22 more)

### Community 2 - "BulkImportWizard.tsx"
Cohesion: 0.11
Nodes (19): BulkImportPreviewReport(), ImageEntry, BulkImportWizard(), goToPreview(), startCommit(), chunkByHandle(), getImportApi(), ImageEntry (+11 more)

### Community 3 - "admin/dashboard.ts"
Cohesion: 0.08
Nodes (46): AdminAnalyticsPage(), ErrorBanner(), inr(), Kpi(), Section(), Skeleton(), Value(), ACTIVITY_ICON (+38 more)

### Community 4 - "StatusChip.tsx"
Cohesion: 0.18
Nodes (10): ADMIN_MAP, COMPANY_STATUS_VARIANT, COMPANY_VARIANT_CLASS, CompanyVariant, EMPLOYEE_MAP, SELLER_ACCOUNT_MAP, SELLER_COLOR_MAP, SELLER_LABEL (+2 more)

### Community 5 - "assignments/page.tsx"
Cohesion: 0.16
Nodes (24): ACTION_COPY, AdminAssignmentsPage(), B2BActions(), B2BAssignment, B2BCustomerInfo(), B2BUserCard(), B2BUserRow(), CompanyCard() (+16 more)

### Community 6 - "sellers/[id]/page.tsx"
Cohesion: 0.10
Nodes (32): AdminSellerDetailPage(), allowedTransitions(), SellerDetailInner(), SellerEditForm(), SellerPerformancePanel(), SellerProductsSection(), SellerStatusPanel(), AdminSellersPage() (+24 more)

### Community 7 - "admin/products.ts"
Cohesion: 0.11
Nodes (38): actionLabel(), AddVariantForm(), AdminProductDetailPage(), AttributeValuePicker(), FlashSaleEditor(), ImageManager(), inr(), ProductEditForm() (+30 more)

### Community 8 - "checkout/page.tsx"
Cohesion: 0.07
Nodes (45): EmployeeCheckoutPage(), handleSubmit(), runCheckout(), Field(), FieldProps, INITIAL_ADDRESS, fmt(), fmtDate() (+37 more)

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
Cohesion: 0.23
Nodes (11): HomePage(), AddButton(), floats, HomeHeroFloats(), stock(), ScrollRow(), Brand(), fallbackBrands (+3 more)

### Community 14 - "importMapping.ts"
Cohesion: 0.21
Nodes (13): ATTRIBUTE_SYNONYMS, buildTargets(), IGNORE_TARGET, levenshtein(), MapTarget, matchOne(), NEW_ATTRIBUTE_KEY, NEW_ATTRIBUTE_TARGET (+5 more)

### Community 15 - "admin/submissions/[id]/page.tsx"
Cohesion: 0.14
Nodes (27): AdminSubmissionDetailPage(), AttributeReviewPanel(), CategoryReviewPanel(), ModeratePanel(), ResolveRow(), SubmissionDetailInner(), VariantsTable(), ATTR_REVIEW_KEY() (+19 more)

### Community 16 - "enquiries.ts"
Cohesion: 0.11
Nodes (17): AdminEnquiry, AdminEnquiryItem, ApproveQuotationInput, ContactLead, ContactLeadsResponse, EnquiriesResponse, EnquiryCounts, EnquiryType (+9 more)

### Community 17 - "admin/orders.ts"
Cohesion: 0.10
Nodes (28): AdminOrderDetailPage(), handleRefund(), handleStatusChange(), formatDate(), getErrorMessage(), inr(), NEXT_STATUSES, AdminOrdersPage() (+20 more)

### Community 18 - "company/page.tsx"
Cohesion: 0.14
Nodes (22): BrandLogoCard(), CHART_SUBTITLE, compact(), CompanyOverviewPage(), fmtBucket(), MONTHS, niceCeil(), RANGE_LABEL (+14 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.14
Nodes (17): CareerDetailPage(), jakarta, mono, ImportResult, ApiError, ApiFetchOptions, ApplyInput, JobOpening (+9 more)

### Community 20 - "reviews/page.tsx"
Cohesion: 0.08
Nodes (38): AdminCustomersPage(), Filter, FILTERS, initials(), TYPE_STYLE, AdminReviewsPage(), blankCreateForm(), CreateReviewModal() (+30 more)

### Community 21 - "adminFetch"
Cohesion: 0.15
Nodes (26): AdminCareersPage(), APP_STATUSES, AppDraft, ApplicationsTab(), ApplicationStatusCell(), EMPTY_APP, EMPTY_OPENING, errMsg() (+18 more)

### Community 22 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 23 - "users/page.tsx"
Cohesion: 0.24
Nodes (14): AdminUsersPage(), Draft, EMPTY, fmtDate(), ROLE_CHIP, ROLES, AdminUser, CreateUserInput (+6 more)

### Community 24 - "useAdminProfile"
Cohesion: 0.10
Nodes (31): AdminLayout(), PUBLIC, AdminSettingsPage(), ChangePasswordSection(), fmtDate(), ProfileSection(), AdminGuard(), noopSubscribe() (+23 more)

### Community 25 - "account/page.tsx"
Cohesion: 0.05
Nodes (59): AccountPage(), CAT_HEADS, Catalogue, Empty(), formatDate(), formatINR(), initials(), Profile (+51 more)

### Community 26 - "react"
Cohesion: 0.06
Nodes (72): AdminLoginPage(), btn(), mockApi, verifyEmail(), CompanyLoginPage(), LoginForm(), ActivateForm(), ActivatePage() (+64 more)

### Community 27 - "leads/page.tsx"
Cohesion: 0.21
Nodes (12): AdminLeadsPage(), FOLLOW_UP_STATUSES, formatDate(), getErrorMessage(), LEAD_TYPES, LeadsTable(), LeadStatusCell(), handleChange() (+4 more)

### Community 28 - "blogs/[id]/page.tsx"
Cohesion: 0.15
Nodes (23): AdminBlogEditorPage(), blankForm(), CreateBlogForm(), handleSubmit(), EditBlogForm(), handleSubmit(), joinTags(), parseTags() (+15 more)

### Community 29 - "taxonomy.ts"
Cohesion: 0.10
Nodes (35): AddValueForm(), AdminAttributesPage(), AttributeCard(), AttributesList(), CreateAttributeForm(), EditAttributeInline(), EditValueForm(), ValueChip() (+27 more)

### Community 30 - "coupons/page.tsx"
Cohesion: 0.17
Nodes (20): AdminCouponsPage(), blankForm(), CouponFormModal(), buildPayload(), handleSubmit(), CouponFormModalProps, CouponRow(), CouponsTable() (+12 more)

### Community 31 - "employee/catalog.ts"
Cohesion: 0.12
Nodes (24): EmployeeProductsPage(), toggleAttr(), toggleCat(), FilterSidebar(), Sheet(), SORT_OPTIONS, PortalAbout, PortalAnnouncement (+16 more)

### Community 32 - "apiFetch"
Cohesion: 0.18
Nodes (26): AddEmployeeModal(), BulkPointsModal(), CompanyEmployeesPage(), employeeName(), EmployeeRow(), RequestPointsModal(), TopUpStepper(), apiFetch() (+18 more)

### Community 33 - "company/quotations/page.tsx"
Cohesion: 0.11
Nodes (22): CompanyQuotationsPage(), EnquiryRow(), EnvelopeIcon(), RaiseEnquiryModal(), PageHeader(), CompanyQuotation, CompanyQuotationContact, CompanyQuotationItem (+14 more)

### Community 34 - "company/products/page.tsx"
Cohesion: 0.20
Nodes (15): CompanyProductsPage(), PencilIcon(), ProductRow(), ProductThumbnail(), RequestProductsModal(), CompanyProduct, PatchProductBody, PatchProductResult (+7 more)

### Community 35 - "SubmissionForm.tsx"
Cohesion: 0.22
Nodes (17): NewSubmissionPage(), BulkVariantPanel(), Cat, CatAttr, emptyVariant(), LocalAttr, LocalVariant, norm() (+9 more)

### Community 36 - "app/products/[slug]/page.tsx"
Cohesion: 0.13
Nodes (19): benefits, CareersPage(), heroPills, jakarta, mono, steps, generateMetadata(), PageProps (+11 more)

### Community 37 - "QuotationCartView.tsx"
Cohesion: 0.06
Nodes (53): CartPage(), CartShell(), EmptyCart(), EmployeeCartPage(), formatPrice(), QuotationPage(), CartItemRow(), CartItemRowProps (+45 more)

### Community 38 - "seller/submissions.ts"
Cohesion: 0.27
Nodes (11): SubmissionDetailPage(), DraftVariant, importSubmissionsCsv(), Paginated, Submission, T, useImportSubmissions(), useReviseSubmission() (+3 more)

### Community 39 - "seller/products.ts"
Cohesion: 0.10
Nodes (31): SellerDashboardPage(), STATUS_LABEL, AddVariantForm(), ProductDetailPage(), VariantRow(), ProductRow(), SellerProductsPage(), SubmissionsPage() (+23 more)

### Community 40 - "fmtDate"
Cohesion: 0.33
Nodes (8): AdminSubmissionsPage(), SubmissionRow(), SubmissionsTable(), AdminSubmission, SUBMISSIONS_LIST_KEY(), SubmissionStatus, useSubmissions(), fmtDate()

### Community 41 - "about/page.tsx"
Cohesion: 0.22
Nodes (8): AboutPage(), advantages, advTags, directors, jakarta, metadata, mono, stats

### Community 42 - "approvals/page.tsx"
Cohesion: 0.24
Nodes (14): actionChipLabel(), AdminApprovalsPage(), ApprovalChangePanel(), ApprovalRow(), ChangeFieldRow(), groupByType(), TYPE_LABEL, ApprovalChangeDetail (+6 more)

### Community 43 - "StatusChip"
Cohesion: 0.19
Nodes (15): CompanyOrderDetailPage(), CompanyOrdersPage(), TABS, StatusChip(), buildQuery(), CompanyOrdersFilter, CompanyOrderSummary, exportCompanyOrdersCsv() (+7 more)

### Community 44 - "ConfirmDialog.tsx"
Cohesion: 0.33
Nodes (6): AlertOptions, ConfirmContext, ConfirmContextValue, ConfirmOptions, DialogState, Tone

### Community 45 - "ui.ts"
Cohesion: 0.14
Nodes (23): EmployeeDashboard(), EMPLOYEE_CART, AnnouncementsSection(), CompanyAbout(), Block(), ContentBlocks(), FeaturedProducts(), PortalHero() (+15 more)

### Community 46 - "quotations/[id]/page.tsx"
Cohesion: 0.27
Nodes (13): AdminQuotationDetailPage(), editedItems(), handleApprove(), handleSaveDraft(), handleStatusChange(), handleSubmitForApproval(), getErrorMessage(), QUOTATION_STATUSES (+5 more)

### Community 47 - "CompanyCatalogSection"
Cohesion: 0.33
Nodes (5): ComboAdd(), CompanyCatalogSection(), COMPANY_CATALOG_KEY(), useCompanyCatalog(), useUpdateCompanyCatalog()

### Community 48 - "seller/support.ts"
Cohesion: 0.25
Nodes (12): CHIP, SellerSupportPage(), Thread(), Paginated, SupportTicket, T, TicketMessage, TicketStatus (+4 more)

### Community 49 - "@tanstack/react-query"
Cohesion: 0.05
Nodes (54): EmployeeGuard(), EmployeeLayout(), PUBLIC, Field(), initials(), memberSince(), ProfilePage(), handleLogout() (+46 more)

### Community 50 - "CreateProductModal.tsx"
Cohesion: 0.43
Nodes (6): CreateProductModal(), COMPANIES_LIST_KEY(), useCompanies(), CreateProductBody, useCreateProduct(), useCategories()

### Community 51 - "useConfirm"
Cohesion: 0.23
Nodes (12): AdminCustomerDetailPage(), CompanyName(), PointsProposalsPage(), useConfirm(), useCompany(), useCustomer(), AdminPointsProposal, DecideProposalBody (+4 more)

### Community 52 - "admin/support/page.tsx"
Cohesion: 0.31
Nodes (11): AdminSupportPage(), FILTERS, Thread(), AdminTicket, Paginated, TicketStatus, useAdminClose(), useAdminReply() (+3 more)

### Community 53 - "otp.ts"
Cohesion: 0.33
Nodes (8): OtpModal(), OtpModalProps, RequestOtpBody, RequestOtpResult, useRequestOtp(), useVerifyOtp(), VerifyOtpBody, VerifyOtpResult

### Community 54 - "lib/catalog.ts"
Cohesion: 0.17
Nodes (20): PageProps, ProductsPage(), AddToCartMini(), CartTarget, PUBLIC_CART, MoreProducts(), NavProductsMenu(), loadProducts() (+12 more)

### Community 55 - "CompanyLoginSection"
Cohesion: 0.50
Nodes (4): CompanyLoginSection(), COMPANY_LOGINS_KEY(), useCompanyLogins(), useCreateCompanyLogin()

### Community 56 - "companies/page.tsx"
Cohesion: 0.24
Nodes (10): AdminCompaniesPage(), blankForm(), CompaniesTable(), CompanyAvatar(), CompanyRow(), CreateCompanyModal(), CreateCompanyModalProps, ModelPill() (+2 more)

### Community 58 - "admin/api.ts"
Cohesion: 0.22
Nodes (8): AdminLoginCodesPage(), fmtSent(), STATUS_CHIP, _nav, mockApiFetch, LoginCodeRow, LoginCodesPage, useAdminLoginCodes()

### Community 59 - "company/format.ts"
Cohesion: 0.73
Nodes (3): formatLakh(), initials(), parsePointsInput()

### Community 60 - "admin/bulkImport.ts"
Cohesion: 0.26
Nodes (11): done(), apiBase(), authHeaders(), downloadTemplate(), parseSheet(), uploadFolder(), uploadFolderWith(), uploadWithRetry() (+3 more)

### Community 62 - "admin/quotations/page.tsx"
Cohesion: 0.31
Nodes (8): AdminQuotationsPage(), AnalyticsCards(), QUOTATION_STATUSES, QuotationsTable(), SourceChip(), QuotationStatus, useQuotationAnalytics(), useQuotations()

### Community 63 - "companies.ts"
Cohesion: 0.10
Nodes (23): EmployeeWalletPanel(), CompaniesListResponse, COMPANY_PRODUCTS_KEY(), CompanyCatalog, CompanyCatalogProduct, CompanyLogin, CompanyPrimaryContact, CompanyProduct (+15 more)

### Community 65 - "seller/payouts.ts"
Cohesion: 0.31
Nodes (8): inr(), PayoutsPage(), STATUS_CHIP, Paginated, Payout, T, useEarningsSummary(), usePayouts()

### Community 68 - "performance.ts"
Cohesion: 0.36
Nodes (6): FUNNEL_TONE, inr(), SellerPerformancePage(), SellerPerformance, T, useSellerPerformance()

### Community 70 - "Supreme × Elate — Design System"
Cohesion: 0.20
Nodes (9): Animations (`--animate-*` tokens + keyframes in `globals.css`), Auth pages (applied pattern), Colors (`@theme` tokens → Tailwind utilities), Component patterns (canonical class strings — `components/employee/ui.ts`), Glass surface, Gradients, Radii & shadows, Supreme × Elate — Design System (+1 more)

### Community 73 - "DcFooter"
Cohesion: 0.15
Nodes (22): BlogListPage(), fmt(), metadata, BlogPostPage(), fmt(), ClientCaseStudies(), ClientsPage(), cities (+14 more)

### Community 76 - "generate/page.tsx"
Cohesion: 0.11
Nodes (19): ChargeRow, GenerateDocsPage(), GenerateInner(), inr(), Attribute, AttributeValue, CategoryItem, Filters() (+11 more)

### Community 77 - "seller/bulkImport.ts"
Cohesion: 0.57
Nodes (6): apiBase(), authHeaders(), commitImportBatch(), parseSheet(), postJson(), previewImport()

### Community 80 - "File Structure"
Cohesion: 0.15
Nodes (12): Employee Portal Redesign Implementation Plan, File Structure, Global Constraints, Self-Review, Task 11: Auth pages ×4 (login, activate, forgot-password, reset-password), Task 12: Final verification + graph update, Task 1: Shared UI constants module, Task 3: Dashboard → glass hero + quick links (+4 more)

### Community 84 - "PortalBrandingSection.tsx"
Cohesion: 0.14
Nodes (12): CompanyEditForm(), PortalBrandingSection(), ProductsToolbar(), Sheet(), SORTS, useDebounced(), AdminCompany, COMPANY_KEY() (+4 more)

### Community 86 - "employee/products/[slug]/page.tsx"
Cohesion: 0.31
Nodes (8): EmployeeProductPage(), PageProps, AddToCart(), AddToCartProps, AdminProductDetailResponse, ProductVariant, useEmployeeProduct(), useEmployeeRelated()

### Community 88 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **485 isolated node(s):** `jakarta`, `mono`, `metadata`, `stats`, `directors` (+480 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 572 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `companies/[id]/page.tsx`, `marketing/page.tsx`, `BulkImportWizard.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `enquiries/page.tsx`, `admin/payouts/page.tsx`, `app/page.tsx`, `admin/submissions/[id]/page.tsx`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `adminFetch`, `users/page.tsx`, `useAdminProfile`, `account/page.tsx`, `leads/page.tsx`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `apiFetch`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `app/products/[slug]/page.tsx`, `QuotationCartView.tsx`, `seller/submissions.ts`, `seller/products.ts`, `fmtDate`, `approvals/page.tsx`, `StatusChip`, `ConfirmDialog.tsx`, `quotations/[id]/page.tsx`, `seller/support.ts`, `@tanstack/react-query`, `CreateProductModal.tsx`, `useConfirm`, `admin/support/page.tsx`, `otp.ts`, `lib/catalog.ts`, `companies/page.tsx`, `admin/api.ts`, `admin/quotations/page.tsx`, `DcFooter`, `generate/page.tsx`, `PortalBrandingSection.tsx`, `employee/products/[slug]/page.tsx`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Why does `next` connect `react` to `companies/[id]/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `admin/payouts/page.tsx`, `app/page.tsx`, `admin/submissions/[id]/page.tsx`, `admin/orders.ts`, `lib/api.ts`, `reviews/page.tsx`, `useAdminProfile`, `account/page.tsx`, `leads/page.tsx`, `blogs/[id]/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `app/products/[slug]/page.tsx`, `QuotationCartView.tsx`, `seller/submissions.ts`, `seller/products.ts`, `fmtDate`, `about/page.tsx`, `StatusChip`, `ui.ts`, `quotations/[id]/page.tsx`, `@tanstack/react-query`, `CreateProductModal.tsx`, `useConfirm`, `lib/catalog.ts`, `companies/page.tsx`, `admin/quotations/page.tsx`, `DcFooter`, `generate/page.tsx`, `PortalBrandingSection.tsx`, `employee/products/[slug]/page.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `marketing/page.tsx`, `admin/dashboard.ts`, `assignments/page.tsx`, `sellers/[id]/page.tsx`, `admin/products.ts`, `checkout/page.tsx`, `package.json`, `admin/payouts/page.tsx`, `admin/submissions/[id]/page.tsx`, `enquiries.ts`, `admin/orders.ts`, `company/page.tsx`, `lib/api.ts`, `reviews/page.tsx`, `adminFetch`, `users/page.tsx`, `useAdminProfile`, `account/page.tsx`, `react`, `blogs/[id]/page.tsx`, `taxonomy.ts`, `coupons/page.tsx`, `employee/catalog.ts`, `apiFetch`, `company/quotations/page.tsx`, `company/products/page.tsx`, `SubmissionForm.tsx`, `QuotationCartView.tsx`, `seller/submissions.ts`, `seller/products.ts`, `approvals/page.tsx`, `StatusChip`, `seller/support.ts`, `useConfirm`, `admin/support/page.tsx`, `otp.ts`, `lib/catalog.ts`, `admin/api.ts`, `companies.ts`, `seller/payouts.ts`, `performance.ts`, `generate/page.tsx`, `employee/products/[slug]/page.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `jakarta`, `mono`, `metadata` to the rest of the system?**
  _485 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `companies/[id]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `marketing/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Should `BulkImportWizard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._