import { FlexMessage, TextMessage } from '@line/bot-sdk';

export class MessageBuilder {
    // --- Smoothie Mode Messages ---

    static getSmoothieMenu(): FlexMessage {
        return {
            type: 'flex',
            altText: '覚悟を決めてください（メニュー）',
            contents: {
                type: 'bubble',
                header: {
                    type: 'box',
                    layout: 'vertical',
                    backgroundColor: '#2e8b57',
                    contents: [{ type: 'text', text: 'Green Garage Menu', weight: 'bold', color: '#ffffff', size: 'xl' }]
                },
                hero: {
                    type: 'image',
                    url: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80',
                    size: 'full',
                    aspectRatio: '20:13',
                    aspectMode: 'cover'
                },
                body: {
                    type: 'box',
                    layout: 'vertical',
                    contents: [
                        {
                            type: 'box',
                            layout: 'vertical',
                            margin: 'lg',
                            spacing: 'sm',
                            contents: [
                                {
                                    type: 'box',
                                    layout: 'baseline',
                                    contents: [
                                        { type: 'text', text: '泥水（ケール＆ほうれん草）', weight: 'bold', flex: 0, margin: 'sm' },
                                        { type: 'text', text: '¥600', size: 'sm', align: 'end', color: '#aaaaaa' }
                                    ]
                                },
                                { type: 'text', text: '大地の味がします。文字通り。', size: 'xs', color: '#aaaaaa', wrap: true },
                                {
                                    type: 'box',
                                    layout: 'baseline',
                                    margin: 'md',
                                    contents: [
                                        { type: 'text', text: '血液（ビーツ＆ベリー）', weight: 'bold', flex: 0, margin: 'sm' },
                                        { type: 'text', text: '¥650', size: 'sm', align: 'end', color: '#aaaaaa' }
                                    ]
                                },
                                { type: 'text', text: '見た目は事件現場ですが、鉄分は豊富です。', size: 'xs', color: '#aaaaaa', wrap: true }
                            ]
                        }
                    ]
                },
                footer: {
                    type: 'box',
                    layout: 'vertical',
                    contents: [
                        { type: 'button', action: { type: 'message', label: '勇気を出して注文・相談', text: '注文したいのですが、命の保証はありますか？' }, style: 'primary', color: '#2e8b57' }
                    ]
                }
            }
        };
    }

    static getCoupon(): FlexMessage {
        return {
            type: 'flex',
            altText: '期待しないでください（クーポン）',
            contents: {
                type: 'bubble',
                body: {
                    type: 'box',
                    layout: 'vertical',
                    contents: [
                        { type: 'text', text: 'COUPON', weight: 'bold', color: '#d2691e', size: 'xl', align: 'center' },
                        { type: 'separator', margin: 'md' },
                        { type: 'text', text: '店主を「お母さん」と呼んだら', margin: 'md', align: 'center', wrap: true },
                        { type: 'text', text: '10円引き', size: '3xl', weight: 'bold', color: '#2e8b57', align: 'center', margin: 'md' },
                        { type: 'text', text: '※ 店主は30代男性（独身）です。\n※ 恥ずかしがったら無効です。', size: 'xs', color: '#aaaaaa', wrap: true, margin: 'md', align: 'center' }
                    ],
                    borderColor: '#2e8b57',
                    borderWidth: 'medium',
                    cornerRadius: 'md',
                    paddingAll: 'xl'
                }
            }
        }
    }

    static getStampCardRaw(): TextMessage {
        return {
            type: 'text',
            text: 'スタンプカードですね。\n現在：0個\n\nスマホの画面に油性ペンで「丸」を書いてください。それが一番確実です。（嘘です、まだ実装してません）'
        };
    }

    // --- Waterproof Mode Messages ---

    static getCompanyInfo(): TextMessage {
        return {
            type: 'text',
            text: "【株式会社Green Garage】\n\n創業：誰かが雨漏りに泣いたあの日\n業務：防水工事全般、心のひび割れ修復（相談のみ）\n\n「雨漏り」と「情報漏洩」以外は何でも止めます。\n\n住所：そこらへんのガレージ\n代表：水野 弾く（みずの はじく）"
        };
    }

    static getSwitchToWaterproof(): TextMessage {
        return {
            type: 'text',
            text: 'モードチェンジ...\n\n「現実（防水工事）」へ戻ります。\n夢（スムージー）の時間は終わりです。ヘルメットを着用してください。'
        };
    }

    static getSwitchToSmoothie(): TextMessage {
        return {
            type: 'text',
            text: 'モードチェンジ...\n\n「癒やし（スムージー）」へ移行します。\n仕事のことは忘れて、野菜の繊維を感じてください。'
        };
    }

    static getDefaultResponse(): TextMessage {
        return {
            type: 'text',
            text: 'すいません、今ちょっと何言ってるか分からないです。\n\nたぶん、リッチメニューのボタンを押すのが正解だと思いますよ。そこにあるでしょう？下の方に。'
        };
    }
}
