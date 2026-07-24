# FRONTEND SPECIFICATION & UI/UX DESIGN SYSTEM GUIDE
**Project**: BakerTilly HR Platform (`bkt-hr-platform-heroui-alt`)

> [!IMPORTANT]
> **MANDATORY DIRECTIVE FOR ALL AGENTS**:
> Every future code modification, new feature implementation, or component refactoring MUST strictly adhere to this specification. DO NOT introduce arbitrary ad-hoc raw CSS styles, unstyled native HTML controls, custom non-standard animation libraries, or uncoordinated layout shifts.

---

## 1. Core Technology Stack & Architecture Regulations

1. **Framework & Engine**:
   - React 19 + TypeScript (`strict: true`).
   - Vite 8 for production bundle compilation (`npm --prefix frontend run build`).

2. **Official Design Palette Specification (Neutral Corporate Graphite & White)**:
   All interface components MUST strictly conform to the following corporate palette rules:
   - **Фон страниц**: Warm Light Gray `#F5F6F3` (`--color-slate-50`, `--color-bkt-bg`).
   - **Карточки, таблицы и модальные окна**: Pure White `#FFFFFF` (`--color-bkt-card`).
   - **Основной текст и главные кнопки**: Almost-Black Graphite `#1C1F26` (`hover: #292d37`, `--color-slate-900`, `--color-bkt-text`, `--color-bkt-primary`).
   - **Логотип BT**: Dark Graphite `#171B22`.
   - **Вторичный текст**: Calm Gray `#747B84` (`--color-slate-500`, `--color-bkt-muted`).
   - **Вторичные кнопки**: White `#FFFFFF` with gray border `#e2e4e7` and dark text `#1C1F26`.
   - **Дополнительный акцент Blue `#2F6FEB`**: Used **ONLY** for active menu items (`bg-blue-50 text-blue-900 border-blue-600`), field focus (`border-[#2F6FEB]`), links, and info badges. It is **NOT** the main button color!
   - **Статусные цвета**:
     - **Зелёный `#147A4B`**: Успешно, проверено, принято (`bg-emerald-50 text-emerald-800 border-emerald-200`).
     - **Янтарный `#92610F`**: Требует внимания или решения (`bg-amber-50 text-amber-800 border-amber-200`).
     - **Красный `#B23A30`**: Ошибка, риск, отказ или опасное действие (`bg-rose-50 text-rose-800 border-rose-200`).
     - **Светло-серый `#747B84` / `#eaecee`**: Нейтральный или неактивный статус.

3. **UI & Component System Standards**:
   - **HeroUI v3 (`@heroui/react`) FIRST**: Always prioritize native components from `@heroui/react` (`Button`, `Spinner`, `Skeleton`, `Modal`, `Drawer`).
   - **Tailwind CSS v4**: Utility-first CSS classes with standard color tokens configured in `@theme` in `styles.css`.

4. **Central Component Library (`src/bktUi.tsx`)**:
   - ALL shared primitives MUST be imported from [bktUi.tsx](file:///Users/nik1t7n/Projects/enterprise/BakerTilly/bkt-hr-platform-heroui-alt/frontend/src/bktUi.tsx):
     - **`<BktDrawer>`**: Right-side slide-over panel for item inspection.
     - **`<Modal>`**: Center dialog for single-step short forms.
     - **`<BktAutoHeightWrapper>`**: Smooth 240ms container height transitions.
     - **`<BktExpandable>`**: Smooth height/opacity accordions.
     - **`<BktStatusChip>`**: Standardized status badge chip (Success Green, Warning Amber, Error Red, Neutral Gray, Info Blue).

---

## 2. Layout & Display Pattern Guidelines

### Rule 2.1 — Inspection Views Use Drawers (`<BktDrawer>`)
- **Inspection Views** (Employee Profile, Vacancy Pipeline, Candidate Evaluation, Project Details) MUST use `<BktDrawer>`.
- **Reason**: The left-hand list/table remains 100% visible, readable, and interactive.

### Rule 2.2 — Short Single-Step Dialogs Use Modals (`<Modal>`)
- **Single-step actions** (*Create Employee*, *Create Vacancy*, *Add Requirement*, *Confirm Rejection*) MUST use `<Modal>`.

### Rule 2.3 — Zero Cumulative Layout Shift (CLS)
- **Active Navigation States**: Sidebar links and workspace tabs MUST NOT add dynamic border width on click (e.g. adding `border-l-3` only on active).
- **Correct Pattern**: Apply `border-l-3` constantly to all states, toggling `border-transparent` vs `border-blue-600`.
- **Text Wrapping**: Navigation links and titles MUST specify `whitespace-nowrap truncate` to prevent multi-line text wrapping on active states.

---

## 3. Motion & Animation Standards

1. **Expandable Panels (`<BktExpandable>`)**:
   - Duration: `220ms`
   - Easing: `cubic-bezier(0.32, 0.72, 0, 1)`

2. **Container Auto-Height (`<BktAutoHeightWrapper>`)**:
   - Duration: `240ms`
   - Easing: `cubic-bezier(0.32, 0.72, 0, 1)`
   - Measured automatically via `ResizeObserver`.

3. **Slide-over Drawer Animation (`<BktDrawer>`)**:
   - Slide In: `initial={{ x: '100%' }} animate={{ x: 0 }}` (240ms).
   - Slide Out: `exit={{ x: '100%' }}` (220ms via internal `handleClose` controller before state unmount).
   - Backdrop: Delicate `bg-slate-900/15 backdrop-blur-[2px]` covering 100% viewport (`100vw × 100vh`) with tap-outside-to-close handler.

4. **Tab Content Switching**:
   - Single-frame element swap with `opacity: 0 -> 1` over `150ms`.
   - DO NOT use `AnimatePresence mode="wait"` on tab containers of differing heights to prevent 0-height collapse jitter.

---

## 4. Mobile Responsiveness Standards

1. **Touch Tap Targets**:
   - Interactive buttons, close triggers, and tab items MUST have a minimum hit area of `36px - 44px`.
2. **Mobile Bottom-Sheets**:
   - Modals on screens `<640px` MUST adapt into bottom-sheets (`rounded-t-2xl`, `max-h-[92vh]`).
3. **Sticky Sidebar**:
   - Navigation sidebar MUST be pinned to `fixed md:sticky top-14 h-[calc(100vh-3.5rem)] self-start overflow-y-auto`.
4. **File Inputs**:
   - File input elements (`<input type="file">`) MUST be visually hidden (`sr-only`) and wrapped inside custom-styled `<label>` action buttons with icons (`UploadCloud`).

---

## 5. Verification Checklist for Future Agents

Before committing any frontend code, every agent MUST run:
```bash
npm --prefix frontend run build
```
Requirements for pass:
- **0 TypeScript errors**
- **0 unused imports or declared variables**
- **0 unstyled raw HTML elements**
