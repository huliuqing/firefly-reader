/**
 * 语音合成工具模块
 * 使用Web Speech API实现文本到语音的转换
 */

class SpeechSynthesizer {
    constructor() {
        this.speechSynthesis = window.speechSynthesis;
        this.currentUtterance = null;
        this.isPlaying = false;
        this.voice = null;
        this.rate = 1.0;
        this.pitch = 1.0;
        this.volume = 1.0;

        // 语音类型选项
        this.voiceTypes = {
            'default': null,
            'male': 'Microsoft David Desktop - English (United States)',
            'female': 'Microsoft Zira Desktop - English (United States)'
        };

        this.init();
    }

    /**
     * 初始化语音合成器
     */
    init() {
        if (this.speechSynthesis) {
            this.loadVoices();

            // 当语音合成器的语音列表发生变化时重新加载
            this.speechSynthesis.onvoiceschanged = () => {
                this.loadVoices();
            };
        }
    }

    /**
     * 加载可用的语音列表
     */
    loadVoices() {
        const voices = this.speechSynthesis.getVoices();
        console.log('可用的语音列表:', voices);

        // 设置默认语音
        if (voices.length > 0) {
            this.voice = voices[0];
        }
    }

    /**
     * 设置语音类型
     * @param {string} voiceType - 语音类型 ('default', 'male', 'female')
     */
    setVoiceType(voiceType) {
        console.log('设置语音类型:', voiceType);

        if (this.voiceTypes[voiceType]) {
            const voices = this.speechSynthesis.getVoices();
            console.log('可用语音列表:', voices);

            const selectedVoice = voices.find(voice =>
                voice.name.includes(this.voiceTypes[voiceType]));

            if (selectedVoice) {
                this.voice = selectedVoice;
                console.log('已设置语音:', selectedVoice.name);
            } else {
                console.warn('未找到指定语音类型:', this.voiceTypes[voiceType]);
                // 使用默认语音
                if (voices.length > 0) {
                    this.voice = voices[0];
                    console.log('使用默认语音:', voices[0].name);
                }
            }
        } else {
            // 使用默认语音
            const voices = this.speechSynthesis.getVoices();
            if (voices.length > 0) {
                this.voice = voices[0];
                console.log('使用默认语音:', voices[0].name);
            }
        }
    }

    /**
     * 设置语速
     * @param {number} rate - 语速 (0.7-1.3)
     */
    setRate(rate) {
        this.rate = Math.min(Math.max(rate, 0.7), 1.3);
    }

    /**
     * 设置音调
     * @param {number} pitch - 音调 (0-2)
     */
    setPitch(pitch) {
        this.pitch = Math.min(Math.max(pitch, 0), 2);
    }

    /**
     * 设置音量
     * @param {number} volume - 音量 (0-1)
     */
    setVolume(volume) {
        this.volume = Math.min(Math.max(volume, 0), 1);
    }

    /**
     * 朗读文本
     * @param {string} text - 要朗读的文本
     * @param {Function} onEnd - 朗读结束回调函数
     */
    speak(text, onEnd) {
        if (!this.speechSynthesis) {
            console.error('浏览器不支持Web Speech API');
            return;
        }

        // 停止当前正在朗读的内容
        this.stop();

        // 处理停顿标记
        if (text && text.includes('Pause')) {
            this.speakWithPauses(text, onEnd);
            return;
        }

        // 创建新的语音对象
        this.currentUtterance = new SpeechSynthesisUtterance(text);

        // 设置语音参数
        if (this.voice) {
            this.currentUtterance.voice = this.voice;
        }
        this.currentUtterance.rate = this.rate;
        this.currentUtterance.pitch = this.pitch;
        this.currentUtterance.volume = this.volume;

        // 设置事件处理函数
        this.currentUtterance.onstart = () => {
            this.isPlaying = true;
            console.log('开始朗读:', text);
        };

        this.currentUtterance.onend = () => {
            this.isPlaying = false;
            this.currentUtterance = null; // 清除当前语音对象
            console.log('朗读结束');
            if (onEnd && typeof onEnd === 'function') {
                onEnd();
            }
        };

        this.currentUtterance.onerror = (event) => {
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
                case 'cancelled':
                    errorMessage = '语音朗读被取消';
                    break;
                case 'interrupted':
                    errorMessage = '语音朗读被中断';
                    break;
                case 'network':
                    errorMessage = '网络错误导致语音朗读失败';
                    break;
                case 'synthesis-failed':
                    errorMessage = '语音合成失败';
                    break;
                case 'synthesis-unavailable':
                    errorMessage = '语音合成服务不可用';
                    break;
                case 'text-too-long':
                    errorMessage = '文本过长无法朗读';
                    break;
                case 'voice-unavailable':
                    errorMessage = '指定的语音不可用';
                    break;
                default:
                    errorMessage = `语音朗读错误: ${event.error}`;
            }

            console.error('语音朗读错误详情:', errorMessage, event);
            this.currentUtterance = null;

            // 语音提示
            if (accessibility.isSupported()) {
                accessibility.speak(`语音朗读出错: ${errorMessage}`);
            }
        };

        // 开始朗读
        this.speechSynthesis.speak(this.currentUtterance);
    }

    /**
     * 带停顿的朗读文本
     * @param {string} text - 包含停顿标记的文本
     * @param {Function} onEnd - 全部朗读结束回调函数
     */
    speakWithPauses(text, onEnd) {
        const parts = text.split(',Pause');
        console.log('带停顿的文本部分:', parts);

        const speakPart = (index) => {
            if (index >= parts.length) {
                // 全部朗读完成
                this.isPlaying = false;
                if (onEnd && typeof onEnd === 'function') {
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

            if (part) {
                // 朗读当前部分
                const utterance = new SpeechSynthesisUtterance(part);

                // 设置语音参数
                if (this.voice) {
                    utterance.voice = this.voice;
                }
                utterance.rate = this.rate;
                utterance.pitch = this.pitch;
                utterance.volume = this.volume;

                utterance.onend = () => {
                    console.log(`部分${index}朗读结束:`, part);

                    // 添加停顿后再朗读下一部分
                    setTimeout(() => {
                        speakPart(index + 1);
                    }, pauseDuration);
                };

                utterance.onerror = (event) => {
                    console.error(`部分${index}朗读出错:`, event.error);
                    // 即使出错也继续下一部分
                    setTimeout(() => {
                        speakPart(index + 1);
                    }, pauseDuration);
                };

                this.speechSynthesis.speak(utterance);
            } else {
                // 如果当前部分为空，直接处理下一部分
                setTimeout(() => {
                    speakPart(index + 1);
                }, pauseDuration);
            }
        };

        // 开始朗读第一部分
        this.isPlaying = true;
        speakPart(0);
    }

    /**
     * 暂停朗读
     */
    pause() {
        if (this.speechSynthesis && this.isPlaying) {
            this.speechSynthesis.pause();
            this.isPlaying = false;
            console.log('暂停朗读');

            // 如果存在当前语音对象，保持引用以便后续恢复
            // 不要在这里设置currentUtterance为null
        }
    }

    /**
     * 恢复朗读
     */
    resume() {
        if (this.speechSynthesis && !this.isPlaying && !this.speechSynthesis.pending && !this.speechSynthesis.paused) {
            // 没有待处理或已暂停的语音时，不能恢复
            console.warn('没有可恢复的语音');
            return;
        }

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
            // 取消所有排队的语音
            this.speechSynthesis.cancel();

            // 重置状态
            this.isPlaying = false;
            this.currentUtterance = null;

            // 如果有正在处理的语音，稍后清除
            if (this.speechSynthesis.pending || this.speechSynthesis.speaking) {
                setTimeout(() => {
                    this.speechSynthesis.cancel();
                    this.currentUtterance = null;
                }, 100);
            }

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
}

// 导出语音合成器实例
export default new SpeechSynthesizer();