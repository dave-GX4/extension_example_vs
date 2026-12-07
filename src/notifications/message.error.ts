import * as vscode from 'vscode'

export async function messageError(){
    const message = await vscode.window.showErrorMessage(
        "Error de prueba: Hola mundo"
    )
}