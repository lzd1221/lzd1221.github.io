# Day 3 | 从 Python 列表到 PyTorch 张量
import torch

# 昨天 get_batch 的一组输出，仅用于观察形状和索引
X = [
    [67, 89, 32, 14],
    [23, 15, 8, 34],
    [10, 23, 15, 8],
]
Y = [
    [89, 32, 14, 65],
    [15, 8, 34, 56],
    [23, 15, 8, 34],
]

# 1. 将 X 和 Y 分别转换成整数张量 x 和 y。
x = torch.tensor(X)
y = torch.tensor(Y)
# 2. 打印 x 的 shape、ndim、dtype。
print(x.shape)
print(x.ndim)
print(x.dtype)
print(x.device)
print(x.numel())
# 3. 分别取第一行、第一列、第二行第三个位置，先猜结果再运行。
print(x[0]) # [67, 89, 32, 14]
print(x[:,0]) # [67, 23, 10]
print(x[1,2]) # 8

# 4. 比较 x[:, 1:] 与 y[:, :-1] 的内容。
print(x[:, 1:])
print(y[:, :-1])


z = torch.arange(60).reshape(3, 4, 5)
print(z)
# z[0]= [[0 1 2 3 4], [5 6 7 8 9], [10 11 12 13 14], [15 16 17 18 19]]
print(z[0])
# z[0].shape = [4, 5]
print(z[0].shape)
# z[:,0].shape = [3,5]
print(z[:,0])
print(z[:,0].shape)
# z[:, :, 0].shape = [3, 4]
print(z[:, :, 0].shape)
# z[0, 1, 2].shape = []，原先误写为 [1]
print(z[0, 1, 2].shape)
# z[:, -1, :].shape = [3, 5]
print(z[:, -1, :].shape)
# z[:, -1:, :].shape = [3, 1, 5]
print(z[:, -1:, :].shape)
# z[0:2, 1:3, :].shape = [2, 2, 5]
print(z[0:2, 1:3, :].shape)
# z[:, :, :2].shape = [3, 4, 2]
print(z[:, :, :2].shape)

a = torch.arange(120)
# a.reshape(12, -1).shape = (12, 10)
print(a.reshape(12, -1).shape)

# a.reshape(-1, 5, 4).shape = (6, 5, 4)
print(a.reshape(-1, 5, 4).shape)

# a.reshape(2, 3, 4, -1).shape = (2, 3, 4, 5)
print(a.reshape(2, 3, 4, -1).shape)

# a.reshape(7, -1).shape = invalid
# print(a.reshape(7, -1).shape)

# a.reshape(-1, -1).shape = invalid
# print(a.reshape(-1, -1).shape)

Q = torch.empty(
    32, 1024, 768,
    dtype=torch.float16
)

Q_heads = Q.reshape(32, 1024, 12, -1)

a = torch.arange(12).reshape(3, 4)
print(a.shape)
print(a.stride()[0]) # 沿着0维移动一个单位，底层存储走4步
print(a.stride()[1]) # 沿着1维移动一个单位，底层存储走1步

# 如果要访问a[2, 1]
# 要走2*stride[0] + 1*stride[1] + storage_offset = 2 * 4 + 1 + 0 = 9

a = torch.arange(12).reshape(3, 4)

b = a.reshape(2, 6)

print("a:")
print(a)

print("b:")
print(b)

print("a shape:", a.shape)
print("b shape:", b.shape)

print("a stride:", a.stride())
print("b stride:", b.stride())

print("a data_ptr:", a.data_ptr())
print("b data_ptr:", b.data_ptr())

b[0, 0] = 999

print(a)
print(b)


x = torch.arange(48).reshape(2, 3, 8)

q = x.view(2, 3, 2, 4)

q_t = q.transpose(1, 2)

q_c = q_t.contiguous()
# | Tensor | Shape | Stride | 是否连续 | 是否与 x 共享存储 |
# |---|---|---|---|---|
# | `x` | `(2,3,8)` | (24,8,1) | 是 | 是 |
# | `q` | (2,3,2,4) | (24,8,4,1) | 是 | 是 |
# | `q_t` | (2,2,3,4) | (24,4,8,1) | 否 | 是 |
# | `q_c` | (2,2,3,4) | (24,12,4,1) | 是 | 否 |


import torch

B, T, H, D = 2, 3, 2, 4

Q = torch.randn(B, T, H, D)
K = torch.randn(B, T, H, D)

# 方案一：直接计算
score1 = Q @ K.transpose(-2, -1)

# 方案二：先转置
Q2 = Q.transpose(1, 2)
K2 = K.transpose(1, 2)

score2 = Q2 @ K2.transpose(-2, -1)

# 方案三：einsum
score3 = torch.einsum(
    "bihd,bjhd->bhij",
    Q,
    K
)

print("score1:", score1.shape)
print("score2:", score2.shape)
print("score3:", score3.shape)

print(torch.allclose(score2, score3))


import torch

s1 = torch.tensor([10.0, 0.0])
s2 = torch.tensor([0.0, 10.0])

# 单头
single = torch.softmax(
    (s1 + s2) / (2 ** 0.5),
    dim=-1
)

# 多头
head1 = torch.softmax(s1, dim=-1)
head2 = torch.softmax(s2, dim=-1)

print("Single Head:", single)
print("Head 1:", head1)
print("Head 2:", head2)


# 多头注意力代码：
import torch
import torch.nn as nn
import math


class MultiHeadAttention(nn.Module):

    def __init__(self, embed_dim, num_heads):
        super().__init__()

        self.embed_dim = embed_dim
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads

        assert embed_dim % num_heads == 0

        self.W_q = nn.Linear(embed_dim, embed_dim)
        self.W_k = nn.Linear(embed_dim, embed_dim)
        self.W_v = nn.Linear(embed_dim, embed_dim)

        self.W_o = nn.Linear(embed_dim, embed_dim)

    def forward(self, x):

        B, T, C = x.shape

        H = self.num_heads
        D = self.head_dim

        # 1. 计算 Q、K、V
        Q = self.W_q(x)
        K = self.W_k(x)
        V = self.W_v(x)

        # 2. 拆分多个 Head
        Q = Q.view(B, T, H, D).transpose(1, 2)
        K = K.view(B, T, H, D).transpose(1, 2)
        V = V.view(B, T, H, D).transpose(1, 2)

        # 3. 计算相关性分数
        scores = Q @ K.transpose(-2, -1)

        # 4. 缩放
        scores = scores / math.sqrt(D)

        # 5. 加入因果掩码
        mask = torch.tril(
            torch.ones(T, T, device=x.device)
        )

        scores = scores.masked_fill(
            mask == 0, float("-inf")
        )

        # 6. Softmax
        weights = torch.softmax(scores, dim=-1)

        # 7. 加权聚合 Value
        output = weights @ V

        # 8. 拼接多个 Head
        output = (
            output.transpose(1, 2)
            .contiguous()
            .view(B, T, C)
        )

        # 9. 输出投影
        output = self.W_o(output)

        return output

# 整理笔记时补做的因果掩码检查
torch.manual_seed(42)
model = MultiHeadAttention(embed_dim=8, num_heads=2).eval()
u = torch.randn(2, 3, 8)
v = u.clone()
v[:, -1, :] += 10
with torch.no_grad():
    before = model(u)
    after = model(v)
assert before.shape == (2, 3, 8)
assert torch.allclose(before[:, :2], after[:, :2])
assert not torch.allclose(before[:, -1], after[:, -1])
print("Causal mask test passed")
