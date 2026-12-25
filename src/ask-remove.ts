// Deleting a chat, from its own menu or from the list. It goes at once, and Undo in the message brings it back.
import type { App } from './app';
import { deleteChat, undeleteChat, type AskChat } from './ask-history';
import type { ChatNow } from './ask-turns';

interface Shown { newChat(): void; openChat(c: AskChat): void; chatChanged(): void }

export function chatRemover(app: App, now: ChatNow, shown: Shown): (subject: string, id: string) => void {
  return (subject, id) => {
    const here = id === now.chatId;
    if (here) now.cancel?.();
    const chat = deleteChat(subject, id);
    if (here) shown.newChat(); else shown.chatChanged();
    if (!chat) return;
    app.toast('Chat deleted', 8000, { label: 'Undo', run: () => {
      undeleteChat(subject, chat);
      // The one that was on screen comes back to it, unless something else has been opened since.
      if (here && !now.chatId && subject === now.key) shown.openChat(chat); else shown.chatChanged();
    } });
  };
}
