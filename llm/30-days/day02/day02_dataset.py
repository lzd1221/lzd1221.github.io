import random

tokens = [
    10, 23, 15, 8, 34, 56, 78, 90,
    12, 45, 67, 89, 32, 14, 65, 98
]

block_size = 4
batch_size = 3


def get_batch(tokens, block_size, batch_size):
    X = []
    Y = []
    # 自己实现
    # randint 包含右边界
    for i in range(batch_size):
        start_pos = random.randint(0, len(tokens) - block_size - 1)
        x = tokens[start_pos: start_pos + block_size]
        y = tokens[start_pos+1: start_pos + block_size + 1]
        X.append(x)
        Y.append(y)
    return X, Y


X, Y = get_batch(tokens, block_size, batch_size)

print("X:", X)
print("Y:", Y)

assert len(X) == batch_size
assert len(Y) == batch_size

for x, y in zip(X, Y):

    assert len(x) == block_size
    assert len(y) == block_size

    assert x[1:] == y[:-1]
