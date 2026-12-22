from collections import Counter

corpus = {
    "运动鞋": 10,
    "运动服": 6,
    "篮球鞋": 8,
    "篮球服": 4,
    "跑步鞋": 5
}

words = {}

for word, freq in corpus.items():
    words[tuple(word)] = freq

# print(words)

vocab = set()

for word in corpus:
    for char in word:
        vocab.add(char)

# print(vocab)
# print("词表大小：", len(vocab))


def get_stats(words):

    pairs = Counter()

    for tokens, freq in words.items():

        for i in range(len(tokens) - 1):

            pair = (tokens[i], tokens[i + 1])

            pairs[pair] += freq

    return pairs

stats = get_stats(words)

# print(stats)


best_pair = max(stats, key=stats.get)

# print("最高频的组合：", best_pair)
# print("出现次数：", stats[best_pair])


def merge_pair(pair, words):

    new_words = {}

    # 在这里实现合并逻辑
    for keys, num in words.items():
        i = 0
        new_keys = []
        while i < len(keys):
            if i < len(keys) - 1 and keys[i] == pair[0] and keys[i+1] == pair[1]:
                new_keys.append(keys[i]+keys[i+1])
                i = i + 2
            else:
                new_keys.append(keys[i])
                i = i + 1
        new_words[tuple(new_keys)] = num


    return new_words

pair = ("运", "动")

words = {
    ("运", "动", "鞋"): 10,
    ("运", "动", "服"): 6,
    ("篮", "球", "鞋"): 8,
    ("篮", "球", "服"): 4,
    ("跑", "步", "鞋"): 5
}

# print(merge_pair(pair, words))

# 预期输出
# {
#     ("运动", "鞋"): 10,
#     ("运动", "服"): 6,
#     ("篮", "球", "鞋"): 8,
#     ("篮", "球", "服"): 4,
#     ("跑", "步", "鞋"): 5
# }


def train(words, vocab, num_merges):

    merges = []

    # 自己实现训练循环
    for i in range(num_merges):
        stats = get_stats(words)
        if not stats:
            break
        best_pair = max(stats, key=stats.get)
        # print("the " + str(i) + " circle")
        # print(stats)
        # print(best_pair)
        words = merge_pair(best_pair, words)
        new_token = "".join(best_pair)
        vocab.add(new_token)
        merges.append(best_pair)
        # print(words)
    return vocab, merges, words

vocab, merges, words = train(words, vocab, 10)
# print(vocab)
# print(words)
# print(merges)
# assert len(vocab) == 16
# assert len(merges) == 8
# assert isinstance(merges[0], tuple)
# assert merges[0] == ("运", "动")
# assert merges[1] == ("篮", "球")


token_to_id = {
    token: i
    for i, token in enumerate(sorted(vocab))
}

id_to_token = {
    i: token
    for token, i in token_to_id.items()
}

print(token_to_id)
print(id_to_token)

def encode(text, merges, token_to_id):
    ids=[]
    # 1. 将输入文本拆分成字符
    words = {tuple(text): 1}
    # 2. 按训练顺序应用合并规则
    for token in merges:
        words = merge_pair(token, words)
    # 3. 将合并后的 Token 转换为 ID
    for keys, num in words.items():
        for key in keys:
            ids.append(token_to_id[key])
    return ids

def decode(ids, id_to_token):
    tokens = []
    # 1. 将每个 ID 转换回 Token
    for id in ids:
        tokens.append(id_to_token[id])
    # 2. 拼接所有 Token
    text = "".join(tokens)
    return text
text = "篮球运动鞋"

ids = encode(text, merges, token_to_id)

print(ids)

result = decode(ids, id_to_token)

print(result)


assert len(ids) == 2
assert result == text
