import * as vscode from 'vscode'
import { registerLifeCommands } from './commands/register.life.commands';

export function activate(context: vscode.ExtensionContext){
    registerLifeCommands(context);
}

export function deactivate(){
}