#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

# 生成静态文件
pnpm build

# 进入生成的文件夹
cd dist

# 如果是发布到自定义域名
# echo 'www.example.com' > CNAME

git init -b master
git add -A
git commit -m 'deploy'

# 注意：与原项目 self-blog-web 推送到同一个仓库，会强制覆盖线上内容
git push -f git@github.com:AI-fisher/AI-fisher.github.io.git master

cd -
