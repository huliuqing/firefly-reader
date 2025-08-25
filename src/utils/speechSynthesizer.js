/**
 * 语音合成工具模块
 * 使用Web Speech API实现文本到语音的转换
 */

class SpeechSynthesizer {
    constructor() {
        this.speechSynthesis = window.speechSynthesis;
        this.currentUtterance = null;
        this.isPlaying = false;
        this.lang = 'zh-CN';
        this.voice = null;
        this.rate = 1.0;
        this.pitch = 1.0;
        this.volume = 1.0;

        // 语言选项
        this.languages = {
            'mandarin': [  // 普通话
                // Chrome/Windows 中文普通话语音
                'Microsoft Yaoyao',
                'Google 中文（中国大陆）',
                // Chrome/macOS 中文普通话语音
                'Ting-Ting',
                'Huihui',
                'Liangliang',
                // 其他可能的中文普通话语音
                'zh-CN',
                'Chinese'
            ],
            'cantonese': [  // 粤语
                // Chrome/macOS 粤语语音
                'Sin-ji',
                // Windows 粤语语音
                'Microsoft Tracy',
                // 其他可能的粤语语音
                'zh-HK',
                'Cantonese'
            ],
            'japanese': [  // 日语
                'Google 日语',
                'Kyoko',
                'O-Ren',
                'ja-JP',
                'Japanese'
            ],
            'english': [  // 英语
                'Google US English',
                'Google UK English',
                'Microsoft David',
                'Microsoft Zira',
                'Alex',
                'Samantha',
                'en-US',
                'en-GB'
            ],
            'wu': [  // 吴语（上海话等）
                'wu-CN',
                'Wu Chinese'
            ],
            'minnan': [  // 闽南语
                'zh-TW',
                'Taiwanese',
                'Minnan'
            ]
        };

        this.init();
    }

    /**
     * 初始化语音合成器
     */
    init() {
        if (this.speechSynthesis) {
            // 延迟加载语音列表，确保在Chrome中正确获取
            setTimeout(() => {
                this.loadVoices();
            }, 100);

            // 当语音合成器的语音列表发生变化时重新加载
            this.speechSynthesis.onvoiceschanged = () => {
                this.loadVoices();
            };
        } else {
            console.warn('浏览器不支持Web Speech API');
        }
    }

    /**
     * 加载可用的语音列表
     */
    loadVoices() {
        if (!this.speechSynthesis) return;

        const voices = this.speechSynthesis.getVoices();
        console.log('可用的语音列表:', voices);

        // 设置默认语音
        if (voices.length > 0) {
            // 优先选择中文普通话语音
            const mandarinVoice = voices.find(voice =>
                (voice.lang && (voice.lang.startsWith('zh-CN') || voice.lang.includes('CN'))) ||
                (voice.name && (voice.name.includes('中文') || voice.name.includes('Chinese') ||
                    voice.name.includes('Ting-Ting') || voice.name.includes('Yaoyao') ||
                    voice.name.includes('Huihui') || voice.name.includes('Kangkang')))
            );

            if (mandarinVoice) {
                this.voice = mandarinVoice;
                console.log('默认语音设置为中文普通话语音:', this.voice.name, '语言:', this.voice.lang);
            } else {
                this.voice = voices[0];
                console.log('默认语音设置为:', this.voice.name, '语言:', this.voice.lang);
            }
        } else {
            console.warn('未找到可用的语音');
        }
    }

    /**
     * 设置语言类型
     * @param {string} languageType - 语言类型
     */
    setLanguage(languageType) {
        console.log('设置语言类型:', languageType);

        if (this.languages[languageType] && this.speechSynthesis) {
            const voices = this.speechSynthesis.getVoices();
            console.log('可用语音列表:', voices);

            let selectedVoice = null;

            // 如果是数组，尝试匹配其中任何一个
            if (Array.isArray(this.languages[languageType])) {
                console.log('查找语言类型:', this.languages[languageType]);
                // 遍历所有候选语音名称
                for (const voiceName of this.languages[languageType]) {
                    selectedVoice = voices.find(voice =>
                        (voice.name && (voice.name.includes(voiceName) || voice.name === voiceName)) ||
                        (voice.lang && (voice.lang.includes(voiceName) || voice.lang.startsWith(voiceName.substring(0, 2))))
                    );
                    if (selectedVoice) {
                        console.log('找到匹配语音:', voiceName, '实际语音:', selectedVoice.name);
                        break;
                    }
                }

                // 如果没有找到精确匹配，尝试找一个合适的语音
                if (!selectedVoice) {
                    // 根据语言类型查找合适的语音
                    switch (languageType) {
                        case 'mandarin':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('zh-CN') || voice.lang.includes('CN'))) ||
                                (voice.name && (voice.name.includes('中文') || voice.name.includes('Chinese') ||
                                    voice.name.includes('Ting-Ting') || voice.name.includes('Yaoyao') ||
                                    voice.name.includes('Huihui') || voice.name.includes('Kangkang')))
                            );
                            break;
                        case 'cantonese':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('zh-HK') || voice.lang.includes('HK'))) ||
                                (voice.name && (voice.name.includes('粤语') || voice.name.includes('Cantonese') ||
                                    voice.name.includes('Sin-ji') || voice.name.includes('Tracy')))
                            );
                            break;
                        case 'japanese':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('ja'))) ||
                                (voice.name && (voice.name.includes('日语') || voice.name.includes('Japanese') ||
                                    voice.name.includes('Kyoko') || voice.name.includes('O-Ren')))
                            );
                            break;
                        case 'english':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('en'))) ||
                                (voice.name && (voice.name.includes('English') || voice.name.includes('Google US') ||
                                    voice.name.includes('David') || voice.name.includes('Zira') ||
                                    voice.name.includes('Alex') || voice.name.includes('Samantha')))
                            );
                            break;
                        case 'wu':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.includes('wu'))) ||
                                (voice.name && (voice.name.includes('吴语') || voice.name.includes('Wu')))
                            );
                            break;
                        case 'minnan':
                            selectedVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.includes('zh-TW') || voice.lang.includes('TW'))) ||
                                (voice.name && (voice.name.includes('闽南') || voice.name.includes('Taiwanese') ||
                                    voice.name.includes('Minnan')))
                            );
                            break;
                    }
                }
            } else {
                // 单个语音名称匹配
                selectedVoice = voices.find(voice =>
                    voice.name.includes(this.languages[languageType]));
            }

            if (selectedVoice) {
                this.voice = selectedVoice;
                console.log('已设置语音:', selectedVoice.name, '语言:', selectedVoice.lang);
            } else {
                console.warn('未找到指定语言类型:', this.languages[languageType]);
                // 使用默认语音
                if (voices.length > 0) {
                    // 根据语言类型选择合适的默认语音
                    switch (languageType) {
                        case 'mandarin':
                            // 尝试找一个中文普通话语音作为备选
                            const mandarinVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('zh-CN') || voice.lang.includes('CN'))) ||
                                (voice.name && (voice.name.includes('中文') || voice.name.includes('Chinese') ||
                                    voice.name.includes('Ting-Ting') || voice.name.includes('Yaoyao') ||
                                    voice.name.includes('Huihui') || voice.name.includes('Kangkang')))
                            );
                            this.voice = mandarinVoice || voices[0];
                            break;
                        case 'cantonese':
                            // 尝试找一个粤语语音作为备选
                            const cantoneseVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('zh-HK') || voice.lang.includes('HK'))) ||
                                (voice.name && (voice.name.includes('粤语') || voice.name.includes('Cantonese') ||
                                    voice.name.includes('Sin-ji') || voice.name.includes('Tracy')))
                            );
                            this.voice = cantoneseVoice || voices[0];
                            break;
                        case 'japanese':
                            // 尝试找一个日语语音作为备选
                            const japaneseVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('ja'))) ||
                                (voice.name && (voice.name.includes('日语') || voice.name.includes('Japanese') ||
                                    voice.name.includes('Kyoko') || voice.name.includes('O-Ren')))
                            );
                            this.voice = japaneseVoice || voices[0];
                            break;
                        case 'english':
                            // 尝试找一个英文语音作为备选
                            const englishVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.startsWith('en'))) ||
                                (voice.name && (voice.name.includes('English') || voice.name.includes('Google US') ||
                                    voice.name.includes('David') || voice.name.includes('Zira') ||
                                    voice.name.includes('Alex') || voice.name.includes('Samantha')))
                            );
                            this.voice = englishVoice || voices[0];
                            break;
                        case 'wu':
                            // 尝试找一个吴语语音作为备选
                            const wuVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.includes('wu'))) ||
                                (voice.name && (voice.name.includes('吴语') || voice.name.includes('Wu')))
                            );
                            this.voice = wuVoice || voices[0];
                            break;
                        case 'minnan':
                            // 尝试找一个闽南语语音作为备选
                            const minnanVoice = voices.find(voice =>
                                (voice.lang && (voice.lang.includes('zh-TW') || voice.lang.includes('TW'))) ||
                                (voice.name && (voice.name.includes('闽南') || voice.name.includes('Taiwanese') ||
                                    voice.name.includes('Minnan')))
                            );
                            this.voice = minnanVoice || voices[0];
                            break;
                        default:
                            this.voice = voices[0];
                    }
                    console.log('使用默认语音:', this.voice.name, '语言:', this.voice.lang);
                }
            }
        } else {
            // 使用默认语音
            if (this.speechSynthesis) {
                const voices = this.speechSynthesis.getVoices();
                if (voices.length > 0) {
                    // 优先选择中文普通话语音
                    const mandarinVoice = voices.find(voice =>
                        (voice.lang && (voice.lang.startsWith('zh-CN') || voice.lang.includes('CN'))) ||
                        (voice.name && (voice.name.includes('中文') || voice.name.includes('Chinese') ||
                            voice.name.includes('Ting-Ting') || voice.name.includes('Yaoyao') ||
                            voice.name.includes('Huihui') || voice.name.includes('Kangkang')))
                    );
                    this.voice = mandarinVoice || voices[0];
                    console.log('使用默认语音:', this.voice.name, '语言:', this.voice.lang);
                }
            }
        }
    }

    /**
     * 设置语速
     * @param {number} rate - 语速 (0.7-1.3)
     */
    setRate(rate) {
        this.rate = Math.min(Math.max(rate, 0.7), 1.3);
        console.log('语速设置为:', this.rate);
    }

    /**
     * 设置音调
     * @param {number} pitch - 音调 (0-2)
     */
    setPitch(pitch) {
        this.pitch = Math.min(Math.max(pitch, 0), 2);
        console.log('音调设置为:', this.pitch);
    }

    /**
     * 设置音量
     * @param {number} volume - 音量 (0-1)
     */
    setVolume(volume) {
        this.volume = Math.min(Math.max(volume, 0), 1);
        console.log('音量设置为:', this.volume);
    }

    /**
     * 朗读文本
     * @param {string} text - 要朗读的文本
     * @param {Function} onEnd - 朗读结束回调函数
     */
    speak(text, onEnd) {
        console.log('开始朗读文本:', text);
        console.log('浏览器支持检查:', this.isSupported());

        if (!this.speechSynthesis) {
            console.error('浏览器不支持Web Speech API');
            return;
        }

        console.log('SpeechSynthesis状态:', {
            speaking: this.speechSynthesis.speaking,
            pending: this.speechSynthesis.pending,
            paused: this.speechSynthesis.paused
        });

        // 停止当前正在朗读的内容
        this.stop();

        // 处理停顿标记
        if (text && text.includes('Pause')) {
            console.log('检测到停顿标记，使用speakWithPauses方法');
            this.speakWithPauses(text, onEnd);
            return;
        }

        // 创建新的语音对象
        console.log('创建 SpeechSynthesisUtterance 对象');
        this.currentUtterance = new SpeechSynthesisUtterance(text);

        // 设置语音参数
        if (this.voice) {
            this.currentUtterance.voice = this.voice;
            console.log('应用语音设置:', this.voice.name, '语言:', this.voice.lang);
        } else {
            console.warn('未设置语音，将使用默认语音');
        }

        this.currentUtterance.rate = this.rate;
        this.currentUtterance.pitch = this.pitch;
        this.currentUtterance.volume = this.volume;

        console.log('语音参数 - 语速:', this.rate, '音调:', this.pitch, '音量:', this.volume);

        // 设置事件处理函数
        console.log('设置事件处理函数');

        this.currentUtterance.onstart = () => {
            console.log('=== onstart 事件触发 ===');
            this.isPlaying = true;
            console.log('开始朗读:', text);
        };

        this.currentUtterance.onend = () => {
            console.log('=== onend 事件触发 ===');
            this.isPlaying = false;
            this.currentUtterance = null; // 清除当前语音对象
            console.log('朗读结束');
            if (onEnd && typeof onEnd === 'function') {
                console.log('调用结束回调');
                onEnd();
            }
        };

        this.currentUtterance.onerror = (event) => {
            console.log('=== onerror 事件触发 ===');
            this.isPlaying = false;
            console.error('朗读出错:', event.error, event);

            // 特别处理interrupted错误
            if (event.error === 'interrupted') {
                console.log('语音朗读被中断，这是正常现象');
                this.currentUtterance = null;
                return;
            }

            // 提供更详细的错误信息
            let errorMessage = '未知错误';
            switch (event.error) {
                case 'network':
                    errorMessage = '网络错误，无法获取语音数据';
                    break;
                case 'synthesis-failed':
                    errorMessage = '语音合成失败';
                    break;
                case 'synthesis-unavailable':
                    errorMessage = '语音合成服务不可用';
                    break;
                case 'voice-unavailable':
                    errorMessage = '指定的语音类型不可用';
                    break;
                case 'lang-not-supported':
                    errorMessage = '不支持的语言';
                    break;
                default:
                    errorMessage = event.error || '语音朗读出错';
            }

            console.error('朗读出错详情:', errorMessage);
            this.currentUtterance = null; // 确保在错误后清除当前语音对象

            // 如果有错误回调，调用它
            if (onEnd && typeof onEnd === 'function') {
                console.log('调用结束回调（错误情况）');
                onEnd();
            }
        };

        this.currentUtterance.onpause = () => {
            console.log('=== onpause 事件触发 ===');
        };

        this.currentUtterance.onresume = () => {
            console.log('=== onresume 事件触发 ===');
        };

        this.currentUtterance.onmark = () => {
            console.log('=== onmark 事件触发 ===');
        };

        this.currentUtterance.onboundary = (event) => {
            console.log('=== onboundary 事件触发 ===', event.name, '位置:', event.charIndex);
        };

        // 开始朗读
        console.log('准备调用 speechSynthesis.speak 开始朗读');
        console.log('调用前状态:', {
            speaking: this.speechSynthesis.speaking,
            pending: this.speechSynthesis.pending,
            paused: this.speechSynthesis.paused
        });

        // 添加一个小延迟确保在Chrome中正确播放
        setTimeout(() => {
            try {
                console.log('执行 speechSynthesis.speak');
                this.speechSynthesis.speak(this.currentUtterance);
                console.log('speechSynthesis.speak 执行完成');
                console.log('调用后状态:', {
                    speaking: this.speechSynthesis.speaking,
                    pending: this.speechSynthesis.pending,
                    paused: this.speechSynthesis.paused
                });
            } catch (e) {
                console.error('调用 speechSynthesis.speak 时发生异常:', e);
            }
        }, 0);

        // 添加一个检查器，定期检查状态
        const statusChecker = setInterval(() => {
            console.log('状态检查:', {
                speaking: this.speechSynthesis.speaking,
                pending: this.speechSynthesis.pending,
                paused: this.speechSynthesis.paused
            });
        }, 1000);

        // 5秒后停止检查
        setTimeout(() => {
            clearInterval(statusChecker);
        }, 5000);
    }

    /**
     * 带停顿的朗读文本
     * @param {string} text - 包含停顿标记的文本
     * @param {Function} onEnd - 全部朗读结束回调函数
     */
    speakWithPauses(text, onEnd) {
        try {
            console.log('开始带停顿的朗读，文本:', text);

            const parts = text.split(',Pause');
            console.log('带停顿的文本部分:', parts);

            const speakPart = (index) => {
                try {
                    console.log(`处理第${index}部分`);

                    if (index >= parts.length) {
                        // 全部朗读完成
                        this.isPlaying = false;
                        console.log('全部朗读完成');
                        if (onEnd && typeof onEnd === 'function') {
                            console.log('调用结束回调');
                            onEnd();
                        }
                        return;
                    }

                    let part = parts[index];
                    let pauseDuration = 0;

                    // 检查停顿类型
                    if (part.endsWith('Tiny')) {
                        part = part.replace(/Tiny$/, '');
                        pauseDuration = 200; // 短暂停顿
                    } else if (part.endsWith('Short')) {
                        part = part.replace(/Short$/, '');
                        pauseDuration = 500; // 中等停顿
                    } else if (part.endsWith('Long')) {
                        part = part.replace(/Long$/, '');
                        pauseDuration = 1000; // 长停顿
                    }

                    // 去除可能的逗号
                    part = part.replace(/^,/, '').trim();
                    console.log(`第${index}部分文本:`, part, '停顿时间:', pauseDuration);

                    if (part) {
                        // 朗读当前部分
                        console.log('创建 SpeechSynthesisUtterance 对象');
                        const utterance = new SpeechSynthesisUtterance(part);

                        // 设置语音参数
                        if (this.voice) {
                            utterance.voice = this.voice;
                            console.log('设置语音:', this.voice.name);
                        }
                        utterance.lang = this.lang;
                        utterance.rate = this.rate;
                        utterance.pitch = this.pitch;
                        utterance.volume = this.volume;

                        console.log('语音参数 - 语速:', this.rate, '音调:', this.pitch, '音量:', this.volume);

                        utterance.onend = () => {
                            try {
                                console.log(`部分${index}朗读结束:`, part);

                                // 添加停顿后再朗读下一部分
                                setTimeout(() => {
                                    speakPart(index + 1);
                                }, pauseDuration);
                            } catch (e) {
                                console.error(`处理部分${index}结束事件时出错:`, e);
                                // 即使出错也继续下一部分
                                setTimeout(() => {
                                    speakPart(index + 1);
                                }, pauseDuration);
                            }
                        };

                        utterance.onerror = (event) => {
                            try {
                                console.error(`部分${index}朗读出错:`, event.error, event);
                                // 即使出错也继续下一部分
                                setTimeout(() => {
                                    speakPart(index + 1);
                                }, pauseDuration);
                            } catch (e) {
                                console.error(`处理部分${index}错误事件时出错:`, e);
                                // 即使出错也继续下一部分
                                setTimeout(() => {
                                    speakPart(index + 1);
                                }, pauseDuration);
                            }
                        };

                        console.log('调用 speechSynthesis.speak 开始朗读部分:', index);
                        // 添加一个小延迟确保在Chrome中正确播放
                        setTimeout(() => {
                            try {
                                console.log(`调用 speechSynthesis.speak 中:`, JSON.stringify(utterance), this.speechSynthesis, utterance);
                                this.speechSynthesis.speak(utterance);
                            } catch (e) {
                                console.error(`调用 speechSynthesis.speak 时出错:`, e);
                                // 即使出错也继续下一部分
                                setTimeout(() => {
                                    speakPart(index + 1);
                                }, pauseDuration);
                            }
                        }, 0);
                    } else {
                        console.log(`第${index}部分为空，直接处理下一部分`);
                        // 如果当前部分为空，直接处理下一部分
                        setTimeout(() => {
                            speakPart(index + 1);
                        }, pauseDuration);
                    }
                } catch (e) {
                    console.error(`处理部分${index}时出错:`, e);
                    // 即使出错也继续下一部分
                    setTimeout(() => {
                        speakPart(index + 1);
                    }, 0);
                }
            };

            // 开始朗读第一部分
            this.isPlaying = true;
            console.log('开始朗读第一部分');
            speakPart(0);
        } catch (e) {
            console.error('speakWithPauses 方法执行出错:', e);
            this.isPlaying = false;

            // 出错时调用结束回调
            if (onEnd && typeof onEnd === 'function') {
                onEnd();
            }
        }
    }

    /**
     * 暂停朗读
     */
    pause() {
        if (this.speechSynthesis && this.isPlaying) {
            this.speechSynthesis.pause();
            this.isPlaying = false;
            console.log('暂停朗读');
        }
    }

    /**
     * 恢复朗读
     */
    resume() {
        if (this.speechSynthesis && !this.isPlaying) {
            this.speechSynthesis.resume();
            this.isPlaying = true;
            console.log('恢复朗读');
        }
    }

    /**
     * 停止朗读
     */
    stop() {
        if (this.speechSynthesis) {
            this.speechSynthesis.cancel();
            this.isPlaying = false;
            this.currentUtterance = null;
            console.log('停止朗读');
        }
    }

    /**
     * 检查浏览器是否支持Web Speech API
     * @returns {boolean} 是否支持
     */
    isSupported() {
        return !!window.speechSynthesis;
    }

    /**
     * 检查当前是否正在朗读
     * @returns {boolean} 是否正在朗读
     */
    getIsPlaying() {
        return this.isPlaying;
    }

    /**
     * 获取所有可用的语音列表
     * @returns {Array} 语音列表
     */
    getVoices() {
        if (this.speechSynthesis) {
            return this.speechSynthesis.getVoices();
        }
        return [];
    }
}

// 导出语音合成器实例
export default new SpeechSynthesizer();