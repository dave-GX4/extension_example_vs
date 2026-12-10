import * as vscode from 'vscode'

export async function messageProgress() {
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: "Progress Notification",
        cancellable: true
    }, async (progress, token) => {

        const cancelListener = token.onCancellationRequested(() => {
            vscode.window.showInformationMessage("Proceso cancelado");
        });

        try {
            progress.report({ increment: 0, message: "Comenzando..." });
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (token.isCancellationRequested) { return; }

            progress.report({ increment: 10, message: "10% procesado" });
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (token.isCancellationRequested) { return; }

            progress.report({ increment: 20, message: "30% procesado" });
            await new Promise(resolve => setTimeout(resolve, 3000));
            if (token.isCancellationRequested) { return; }

            progress.report({ increment: 70, message: "Finalización del proceso" });
            await new Promise(resolve => setTimeout(resolve, 5000));
            if (token.isCancellationRequested) { return; }

            vscode.window.showInformationMessage("Proceso finalizado");
        } finally {
            cancelListener.dispose();
        }
    });
}