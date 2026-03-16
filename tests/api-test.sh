#!/bin/bash
# 合同管理系统 - API功能测试脚本
# 测试环境: http://localhost:8080
# 测试账号: admin / admin123

echo "========================================="
echo "合同管理系统 - API功能测试"
echo "========================================="
echo ""

# 获取Token
echo ">>> 1. 用户登录测试"
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}')

echo "登录响应: $LOGIN_RESPONSE"
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
echo "Token: ${TOKEN:0:50}..."
echo ""

if [ -z "$TOKEN" ]; then
  echo "FAIL: 无法获取Token，登录失败"
  exit 1
fi

# 测试2: 获取当前用户
echo ">>> 2. 获取当前用户信息"
curl -s -X GET http://localhost:8080/api/auth/current \
  -H "Authorization: Bearer $TOKEN" | head -c 200
echo ""
echo ""

# 测试3: 合同列表
echo ">>> 3. 获取合同列表"
curl -s -X GET "http://localhost:8080/api/contracts?page=0&size=10" \
  -H "Authorization: Bearer $TOKEN" | head -c 300
echo ""
echo ""

# 测试4: 创建合同
echo ">>> 4. 创建合同"
CREATE_RESPONSE=$(curl -s -X POST http://localhost:8080/api/contracts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"测试合同",
    "type":"采购合同",
    "amount":100000,
    "status":"draft",
    "signDate":"2026-03-15",
    "startDate":"2026-03-15",
    "endDate":"2027-03-15",
    "partyA":"甲方公司",
    "partyB":"乙方公司"
  }')
echo "$CREATE_RESPONSE" | head -c 200
CONTRACT_ID=$(echo $CREATE_RESPONSE | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
echo "创建的合同ID: $CONTRACT_ID"
echo ""

# 测试5: 获取合同详情
if [ -n "$CONTRACT_ID" ]; then
  echo ">>> 5. 获取合同详情 ID=$CONTRACT_ID"
  curl -s -X GET "http://localhost:8080/api/contracts/$CONTRACT_ID" \
    -H "Authorization: Bearer $TOKEN" | head -c 200
  echo ""
  echo ""

  # 测试6: 更新合同
  echo ">>> 6. 更新合同"
  curl -s -X PUT "http://localhost:8080/api/contracts/$CONTRACT_ID" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"title":"测试合同-已更新"}' | head -c 100
  echo ""
  echo ""
fi

# 测试7: 用户列表
echo ">>> 7. 获取用户列表"
curl -s -X GET "http://localhost:8080/api/system/users" \
  -H "Authorization: Bearer $TOKEN" | head -c 200
echo ""
echo ""

# 测试8: 角色列表
echo ">>> 8. 获取角色列表"
curl -s -X GET "http://localhost:8080/api/roles" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 测试9: 菜单树
echo ">>> 9. 获取菜单树"
curl -s -X GET "http://localhost:8080/api/menus/tree" \
  -H "Authorization: Bearer $TOKEN" | head -c 200
echo ""
echo ""

# 测试10: 流程定义
echo ">>> 10. 获取流程定义"
curl -s -X GET "http://localhost:8080/api/workflow/process-definitions" \
  -H "Authorization: Bearer $TOKEN" | head -c 200
echo ""
echo ""

# 测试11: 统计概览
echo ">>> 11. 获取统计概览"
curl -s -X GET "http://localhost:8080/api/contracts/stats/overview" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 测试12: 仪表盘
echo ">>> 12. 获取仪表盘数据"
curl -s -X GET "http://localhost:8080/api/contracts/dashboard" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 测试13: 错误密码登录
echo ">>> 13. 错误密码登录测试"
curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"wrongpassword"}' | head -c 100
echo ""
echo ""

# 测试14: 待办任务
echo ">>> 14. 获取待办任务"
curl -s -X GET "http://localhost:8080/api/workflow/tasks?assignee=admin" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 测试15: 合同搜索
echo ">>> 15. 合同搜索"
curl -s -X GET "http://localhost:8080/api/contracts/search?keyword=测试" \
  -H "Authorization: Bearer $TOKEN" | head -c 200
echo ""
echo ""

echo "========================================="
echo "测试完成!"
echo "========================================="
