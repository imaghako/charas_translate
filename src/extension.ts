import console from 'console';
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

	console.log('Congratulations, your extension "charas-translate" is now active!');

	const disposable = vscode.commands.registerCommand('charas-translate.helloWorld', () => {

		vscode.window.showInformationMessage('Hello World from charas_translate!');
	});

	const hovertranslate = vscode.languages.registerHoverProvider('*', {
		
		async provideHover(document, position, token) {
			const range = document.getWordRangeAtPosition(position);
			if (!range) {
                return null; // 単語の上じゃなければ何もしない
            }
			const word = document.getText(range);
			try {
				const url = `https://api.mymemory.translated.net/get?q=${word}&langpair=en|ja`;
				const response = await fetch(url);
				const data = await response.json();
				const translation = data.responseData.translatedText;
				if (translation) {
					return new vscode.Hover(`Translation: ${translation}`);
				}
			} catch (error) {
				console.error('Fetch error:', error);
				return null; // ネットワークエラーなら何もしない
			}
			return null; // 辞書にない単語なら何もしない
		}
	});

	context.subscriptions.push(hovertranslate);
	context.subscriptions.push(disposable);

}

// This method is called when your extension is deactivated
export function deactivate() {}
