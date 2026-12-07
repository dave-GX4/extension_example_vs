import * as vscode from 'vscode'

export async function activation(){
    vscode.commands.executeCommand('setContext', 'ponch.isActivate', true);
}

export async function messageInfoModal(){
    const message = await vscode.window.showInformationMessage(
        "Notificacion de prueba: Hola mundo",
        {
            modal: true,
            detail: "Esta es una notificacion de prueba"
        },
        "Aceptar", 
        "Cerrar"    
    )

    if (message === "Aceptar"){
        vscode.window.showInformationMessage("Has aceptado...")
    } else if (message === "Cerrar"){
        // para cerrar ventana
    } else {
        vscode.commands.executeCommand('workbench.action.closeWindow');
    }
}

export async function messageInfo(){
    const message = await vscode.window.showInformationMessage(
        "Notificacion de prueba: Hola mundo",
        /*{
            modal: false,
            detail: "Esta es una notificacion de prueba"
        },*/
        { title: "Aceptar" },
        { title: "Cerrar", isCloseAffordance: true }
    )

    if (message?.title === "Aceptar"){
        vscode.window.showInformationMessage("Has aceptado...")
    }
}