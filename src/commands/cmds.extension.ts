/*import * as vscode from 'vscode'
import { activation, messageInfo, messageInfoModal } from '../notifications/message.Info';
import { messageWarning } from '../notifications/message.warning';
import { messageError } from '../notifications/message.error';
import { messageProgress } from '../notifications/message.progress';

export function activate(context: vscode.ExtensionContext) {
    const cmdActivar = vscode.commands.registerCommand('ponch.extension.activate', () => {
        activation();
    });

    const cmdMessageInfoModal = vscode.commands.registerCommand('ponch.message.info.modal.show', async () => {
        await messageInfoModal();
    });

    const cmdMessageInfo = vscode.commands.registerCommand('ponch.message.info.show', async () => {
        await messageInfo();
    });

    const cmdMessageWarning = vscode.commands.registerCommand('ponch.message.warning.show', async () => {
        messageWarning();
    });

    const cmdMessageError = vscode.commands.registerCommand('ponch.message.error.show', async () => {
        messageError();
    });

    const cmdMessageProgress = vscode.commands.registerCommand('ponch.message.progress.show', async () => {
        await messageProgress();
    });

    const cmdDesactivar = vscode.commands.registerCommand('ponch.extension.deactivate', () => {
        vscode.commands.executeCommand('setContext', 'ponch.isActivate', false);

        desactive();
    });

    context.subscriptions.push(cmdActivar, cmdMessageInfoModal, cmdMessageInfo, cmdMessageWarning, cmdDesactivar, cmdMessageError, cmdMessageProgress);
}

export function desactive(){
}*/