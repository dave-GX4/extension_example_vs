import * as vscode from 'vscode'

export async function messageProgress(){
    const taskProgress = await vscode.window.withProgress(
        {
            location: vscode.ProgressLocation.Notification,
            title: "Procesando tarea...",
            cancellable: true
        },
        async (progress, token) =>{
            token.onCancellationRequested(() => {
                vscode.window.showInformationMessage("Tarea cancelada por el usuario")
            })

            progress.report({ increment: 0, message: "Iniciando..." })
            await new Promise(resolve => setTimeout(resolve, 1000))
            progress.report({ increment: 20, message: "Procesando..." })
            await new Promise(resolve => setTimeout(resolve, 1000))
            progress.report({ increment: 40, message: "Casi listo..." })
            await new Promise(resolve => setTimeout(resolve, 1000))
            progress.report({ increment: 60, message: "Finalizando..." })
            await new Promise(resolve => setTimeout(resolve, 1000))
            progress.report({ increment: 80, message: "Casi terminado..." })
            await new Promise(resolve => setTimeout(resolve, 1000))
            progress.report({ increment: 100, message: "Tarea completada!" })
            
            return true
        }
    );

    if (taskProgress) {
        vscode.window.showInformationMessage("Tarea completada con éxito!")
    }
}