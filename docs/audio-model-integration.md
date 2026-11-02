# 音频模型接入指南

本文介绍如何通过统一 API 使用语音合成和音乐生成模型。内容面向 API 使用者，包含模型选择、请求格式、音频参数、结果保存和常见问题。

## 1. 使用前准备

请先准备：

- 可访问统一 API 的 API 地址和 API Key；
- 已开通音频模型权限的分组；
- 需要使用的模型名称；
- 能保存音频文件的客户端或服务端环境。

默认 API 地址为 `https://coderapi.vip/v1`。如果访问出现超时或网络链路不稳定，可将域名替换为备用地址 `https://wcf.coderapi.vip/v1`。API Key 只放在请求头中，不要写入前端公开代码、日志或共享文档。

## 2. 可用模型

| 类型 | 模型 | 接口 | 说明 |
| --- | --- | --- | --- |
| 语音合成 | `gemini-3.1-flash-tts` | `/v1/audio/speech` | 将文字转换成语音 |
| 语音合成 | `speech-2.8` | `/v1/audio/speech` | 将文字转换成语音 |
| 音乐生成 | `Suno v5.5` | `/v1/chat/completions` | 根据文字描述生成音乐 |
| 音乐生成 | `suno_music` | `/v1/chat/completions` | 根据文字描述生成音乐 |
| 音乐生成 | `suno-v6-mini` | `/v1/chat/completions` | 根据文字描述生成音乐 |
| 音乐生成 | `suno-v6-wild` | `/v1/chat/completions` | 根据文字描述生成音乐 |

模型是否可用以当前账户的模型列表和分组权限为准。模型名称区分大小写，请使用表中的完整名称。

## 3. 语音合成

语音合成使用 OpenAI 兼容的音频接口。请求体中的 `input` 是要朗读的文字，`voice` 是音色名称，`response_format` 是输出格式，`speed` 是语速。

```bash
curl -X POST "https://coderapi.vip/v1/audio/speech" \
  -H "Authorization: Bearer <API_KEY>" \
  -H "Content-Type: application/json" \
  --output speech.mp3 \
  -d '{
    "model": "gemini-3.1-flash-tts",
    "input": "欢迎使用音频模型。",
    "voice": "alloy",
    "response_format": "mp3",
    "speed": 1
  }'
```

请求字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `model` | 是 | `gemini-3.1-flash-tts` 或 `speech-2.8` |
| `input` | 是 | 要转换成语音的文字 |
| `voice` | 是 | 当前模型支持的音色名称 |
| `response_format` | 否 | `mp3`、`wav`、`opus`、`aac`、`flac` 或 `pcm`；默认使用 `mp3` |
| `speed` | 否 | 语速，通常使用 `0.25` 到 `4`，默认 `1` |
| `instructions` | 否 | 需要模型支持时，用于描述语气、情绪或朗读方式 |

不同模型的音色集合可能不同。遇到音色不支持时，请从当前模型可用的音色中重新选择，不要把其他模型的音色名称直接套用过来。

## 4. 音乐生成

音乐生成使用统一的 Chat Completions 接口。将音乐要求写在一条用户消息中，`model` 使用表中的音乐模型名称。

```bash
curl -X POST "https://coderapi.vip/v1/chat/completions" \
  -H "Authorization: Bearer <API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "suno_music",
    "messages": [
      {
        "role": "user",
        "content": "生成一段轻快的夏日流行音乐，适合旅行视频使用。"
      }
    ],
    "stream": false
  }'
```

提示词可以写明音乐风格、情绪、速度、乐器、语言、人声和使用场景。建议一次只描述一个明确的音乐目标，便于模型稳定理解。

例如：

```text
生成一段舒缓的钢琴与弦乐背景音乐，适合产品介绍视频，情绪温暖，节奏平稳，不要人声。
```

音乐结果可能以音频地址或结构化音频数据返回。客户端 Skill 会自动识别结果并保存音频文件；直接调用 API 时，请读取响应中的音频结果字段或音频地址，不要把普通文本内容当作音频文件保存。

## 5. 使用客户端 Skill

安装 [Coder Media Generation Skill](https://github.com/QLHazyCoder/coder-media-generation-skill) 后，可以直接在支持 Skill 的客户端中使用自然语言生成音频：

```text
$coder-media-generation
先列出当前可用的音频分组和模型，不要生成。
```

生成语音：

```text
$coder-media-generation
把“欢迎使用我们的服务”生成普通话语音。
使用“音频模型”分组，模型选择 gemini-3.1-flash-tts，音色 alloy，MP3 格式，语速 1 倍。
生成后保存到当前项目的 outputs 目录。
```

生成音乐：

```text
$coder-media-generation
生成一段适合咖啡店环境播放的轻松爵士音乐。
使用“音频模型”分组，模型选择 suno_music。
生成后保存到当前项目的 outputs 目录。
```

客户端会在提交前确认模型和参数。第一次使用某个音频分组时，客户端会单独保存该分组的 API Key。音频分组密钥不会替代生图或视频分组密钥，也不会写入 Skill 仓库。

## 6. 结果与文件

- 语音合成通常直接返回音频文件，客户端可以保存为 MP3、WAV 等格式；
- 音乐生成完成后，客户端会提取音频结果并保存到本地；
- 客户端不会覆盖同名文件，会自动生成新的文件名；
- 远程客户端执行时，文件保存在远程执行环境，请从该环境取回；
- 生成失败时保留错误信息，不要在不确定请求结果时连续重复提交。

## 7. 常见问题

### 401 或 403

检查 API Key 是否有效、是否属于当前音频分组，以及账户是否拥有所选模型权限。

### 模型不存在或模型无权限

检查模型名称拼写和大小写，并确认当前分组的模型列表包含该模型。

### 音色不支持

不同语音模型的音色集合不同。改用当前模型支持的音色，并保持 `voice` 字段为字符串。

### 输出不是音频文件

确认请求使用了正确的音频模型和接口。TTS 使用 `/v1/audio/speech`；音乐生成使用 `/v1/chat/completions`。直接调用 API 时，请检查响应中的音频结果字段。

### 请求超时

不要立即重复提交。先确认客户端是否保留了本次请求状态；如果已经得到任务 ID，继续查询原任务；如果没有任务 ID，等待服务状态明确后再发起新的请求。

