import * as vscode from 'vscode'

export async function messageWarning(){
    const message = await vscode.window.showWarningMessage(
        "Advertencia de prueba: Hola mundo",
        /*{
            modal: true,
            detail: "Esta es una advertencia de prueba"
        },*/
        { title: "Aceptar" },
        { title: "Cerrar", isCloseAffordance: true }
    )

    if (message?.title === "Aceptar") {
        vscode.window.showInformationMessage("Has aceptado...");
    }
}