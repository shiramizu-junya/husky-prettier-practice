const greeting = 'hello,world';
function sayHi(name) {
    // Validate input and provide user-friendly error messages
    if (name === undefined || name === null) {
        console.error(
            'エラー: 名前が指定されていません。名前を入力してください。',
        );
        return;
    }

    if (typeof name !== 'string') {
        console.error(
            `エラー: 名前は文字列である必要があります。${typeof name}型が指定されました。`,
        );
        return;
    }

    if (name.trim() === '') {
        console.error('エラー: 名前が空です。有効な名前を入力してください。');
        return;
    }

    console.log(`${greeting} ${name}`);
}
sayHi('Shiramizu');
