// The file-explorer UI stylesheet, injected at runtime. Its parts live in src/css/, one
// file per area of the app, joined here in the order the cascade depends on.
import { BASE_CSS } from './css/base';
import { PARTS_CSS } from './css/parts';
import { SIDEBAR_CSS } from './css/sidebar';
import { HOME_CSS } from './css/home';
import { LISTING_CSS } from './css/listing';
import { OVERLAYS_CSS } from './css/overlays';
import { SETTINGS_PREVIEW_CSS } from './css/settings-preview';
import { STRIP_FILE_BAR_CSS } from './css/strip-file-bar';
import { COMMENTS_CSS } from './css/comments';
import { EDITOR_PREVIEW_CSS } from './css/editor-preview';
import { READING_CSS } from './css/reading';
import { DOC_VIEWS_CSS } from './css/doc-views';
import { FRAME_CSS } from './css/frame';
import { FOUND_FILE_CSS } from './css/found-file';
import { SEARCH_ASK_CSS } from './css/search-ask';
import { ASK_EDITS_CSS } from './css/ask-edits';
import { SETTINGS_CSS } from './css/settings';
import { DECISION_PAGES_CSS } from './css/decision-pages';
import { DP_DESK_CSS } from './css/dp-desk';
import { DP_CAPTURES_CSS } from './css/dp-captures';
import { VOICE_CSS } from './css/voice';
import { WINDOWS_CSS } from './css/windows';
import { PEEK_CSS } from './css/peek';
import { LAST_CSS } from './css/last';

export const CSS = BASE_CSS + PARTS_CSS + SIDEBAR_CSS + HOME_CSS + LISTING_CSS + OVERLAYS_CSS + SETTINGS_PREVIEW_CSS + STRIP_FILE_BAR_CSS + COMMENTS_CSS + EDITOR_PREVIEW_CSS + READING_CSS + DOC_VIEWS_CSS + FRAME_CSS + FOUND_FILE_CSS + SEARCH_ASK_CSS + ASK_EDITS_CSS + SETTINGS_CSS + DECISION_PAGES_CSS + DP_CAPTURES_CSS + VOICE_CSS + WINDOWS_CSS + PEEK_CSS + LAST_CSS + DP_DESK_CSS;
