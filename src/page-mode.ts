// Which bfb page an address is: a folder listing, Home, or a file page, and the
// file or folder it is about. Decided once at start, from the address and the
// settings alone, so it can be tested without a browser.
import type { Settings } from './types';
import { filePagesEnabled } from './storage';
import { ARCHIVE_EXTS, viewOf } from './utils';
import { CODE_EXTS, JSONL_EXTS, TABLE_EXTS } from './renderers';

/** A file Chrome shows as text that bfb should draw instead, by its extension; null for a folder or a file bfb leaves alone. */
export function filePageExt(pathname: string, text = false): string | null {
  if (pathname.endsWith('/')) return null;
  const name = decodeURIComponent(pathname.split('/').pop() || '');
  const bare = name.toLowerCase();
  const ext = ['dockerfile', 'containerfile', 'makefile', 'gitignore'].includes(bare)
    ? bare : name.includes('.') ? name.split('.').pop()!.toLowerCase() : '';
  if (!ext) return text ? 'txt' : null;
  if (CODE_EXTS.has(ext) || TABLE_EXTS.has(ext) || JSONL_EXTS.has(ext) || ext === 'json' || ARCHIVE_EXTS.has(ext)) return ext;
  return text && /^[a-z0-9][\w+-]*$/.test(ext) ? ext : null;
}

/** Where the page is, as the browser reports it. */
export interface Where { pathname: string; hash: string; href: string; contentType: string }

export interface PageMode {
  /** folder/#view=name shows a file Chrome would otherwise download (see pageHref); '' otherwise. */
  viewName: string; viewHref: string;
  /** The file's extension when this is a file page. */
  fileExt: string | null;
  fileMode: boolean; archive: boolean;
  /** Home, from ~/#home, or ~/#decisions (Home on its Decisions tab). */
  homeMode: boolean; toDecisions: boolean;
  /** HTML reads as its source here, fetched, as is any file shown through #view. */
  isHtmlSource: boolean; fetchSource: boolean;
  /** The decoded path, the file's name on a file page, and the folder the page belongs to. */
  rawPath: string; fileName: string; folderPath: string;
  /** The folder's path parts; on a file page, without the file. */
  segments: string[];
}

export function readPage(at: Where, settings: Settings): PageMode {
  const viewName = viewOf(at.hash);
  const viewHref = viewName ? at.href.split('#')[0] + viewName : '';
  const fileExt = filePageExt(viewName ? at.pathname + viewName : at.pathname, at.contentType === 'text/plain');
  const archive = !!fileExt && ARCHIVE_EXTS.has(fileExt);
  const fileMode = !!fileExt && (!!viewName || filePagesEnabled(fileExt, settings));
  const toDecisions = !fileMode && at.hash === '#decisions';
  const homeMode = !fileMode && (at.hash === '#home' || toDecisions);
  const isHtmlSource = fileMode && (fileExt === 'html' || fileExt === 'htm');
  const fetchSource = isHtmlSource || (!!viewName && !archive);
  const rawPath = decodeURIComponent(at.pathname + viewName);
  const segments = rawPath.split('/').filter(Boolean);
  const fileName = fileMode ? (segments.pop() || '') : '';
  const folderPath = fileMode ? '/' + segments.join('/') + (segments.length ? '/' : '') : rawPath;
  return { viewName, viewHref, fileExt, fileMode, archive, homeMode, toDecisions, isHtmlSource, fetchSource, rawPath, fileName, folderPath, segments };
}
