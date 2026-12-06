import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext){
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

    const cmdDesactivar = vscode.commands.registerCommand('ponch.extension.deactivate', () => {
        vscode.commands.executeCommand('setContext', 'ponch.isActivate', false);

        desactive();
    });

    context.subscriptions.push(cmdActivar, cmdMessageInfoModal, cmdMessageInfo, cmdMessageWarning, cmdDesactivar);
}

export async function activation(){
    vscode.commands.executeCommand('setContext', 'ponch.isActivate', true);
}

export async function messageError(){
    const message = await vscode.window.showErrorMessage(
        "Error de prueba: Hola mundo"
    )
}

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

export function desactive(){
}