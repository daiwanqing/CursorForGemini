// 模拟物品数据
const itemDatabase = {
    equipment: [
        { id: 1, name: "光剑 : 极速", type: "武器", rarity: "epic", icon: "⚔️", desc: "攻击速度极快的光剑。" },
        { id: 2, name: "板甲护肩", type: "防具", rarity: "rare", icon: "🛡️", desc: "厚重的板甲护肩，提供高防御。" },
        { id: 3, name: "传承 : 智慧长袍", type: "上衣", rarity: "unique", icon: "👕", desc: "蕴含古代智慧的长袍。" }
    ],
    consumable: [
        { id: 101, name: "雷米的援助", type: "消耗品", count: 120, icon: "🧪", desc: "恢复30%的HP和MP。" },
        { id: 102, name: "顶级力量灵药", type: "消耗品", count: 5, icon: "⚗️", desc: "30分钟内力量+175。" }
    ],
    material: [
        { id: 201, name: "无色小晶块", type: "材料", count: 12580, icon: "🧊", desc: "施放技能时消耗的必要材料。" },
        { id: 202, name: "炉岩碳", type: "材料", count: 350, icon: "🪨", desc: "强化装备时使用的材料。" }
    ],
    profession: [],
    quest: []
};

// 当前选中的 Tab
let currentTab = 'equipment';

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initGrid();
    renderItems(currentTab);
    setupTabs();
    setupTooltip();
});

// 初始化网格 (8x7 = 56格)
function initGrid() {
    const gridContainer = document.getElementById('inventory-grid');
    gridContainer.innerHTML = '';
    
    // 生成 56 个格子
    for (let i = 0; i < 56; i++) {
        const slot = document.createElement('div');
        slot.className = 'grid-slot';
        slot.dataset.index = i;
        gridContainer.appendChild(slot);
    }
}

// 渲染物品
function renderItems(tabName) {
    const items = itemDatabase[tabName] || [];
    const slots = document.querySelectorAll('.grid-slot');
    
    // 清空所有格子
    slots.forEach(slot => {
        slot.innerHTML = '';
        slot.removeAttribute('data-item-id');
    });

    // 填充物品
    items.forEach((item, index) => {
        if (index < slots.length) {
            const slot = slots[index];
            slot.dataset.itemId = item.id; // 用于查找数据
            
            const itemDiv = document.createElement('div');
            itemDiv.className = `item rarity-${item.rarity || 'common'}`;
            
            // 使用 emoji 作为图标占位
            itemDiv.innerHTML = `<span style="font-size: 24px;">${item.icon}</span>`;
            
            if (item.count) {
                const countSpan = document.createElement('span');
                countSpan.className = 'item-count';
                countSpan.textContent = item.count > 9999 ? '9999+' : item.count;
                itemDiv.appendChild(countSpan);
            }
            
            slot.appendChild(itemDiv);
        }
    });
}

// Tab 切换逻辑
function setupTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 移除旧的 active
            document.querySelector('.tab.active').classList.remove('active');
            // 添加新的 active
            tab.classList.add('active');
            
            currentTab = tab.dataset.tab;
            renderItems(currentTab);
        });
    });
}

// Tooltip 逻辑
function setupTooltip() {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);
    
    const gridContainer = document.getElementById('inventory-grid');

    gridContainer.addEventListener('mouseover', (e) => {
        const slot = e.target.closest('.grid-slot');
        if (slot && slot.children.length > 0) {
            const itemId = slot.dataset.itemId;
            const item = findItemById(itemId);
            
            if (item) {
                showTooltip(tooltip, item);
            }
        }
    });

    gridContainer.addEventListener('mousemove', (e) => {
        const slot = e.target.closest('.grid-slot');
        if (slot && slot.children.length > 0) {
            moveTooltip(tooltip, e.pageX, e.pageY);
        } else {
            tooltip.style.display = 'none';
        }
    });

    gridContainer.addEventListener('mouseout', () => {
        tooltip.style.display = 'none';
    });
}

function findItemById(id) {
    // 简单的扁平化搜索
    for (const key in itemDatabase) {
        const found = itemDatabase[key].find(i => i.id == id);
        if (found) return found;
    }
    return null;
}

function showTooltip(tooltip, item) {
    let rarityColorClass = '';
    if (item.rarity === 'epic') rarityColorClass = 'text-epic';
    else if (item.rarity === 'rare') rarityColorClass = 'text-rare';
    else if (item.rarity === 'unique') rarityColorClass = 'text-unique';

    tooltip.innerHTML = `
        <div class="tooltip-title ${rarityColorClass}">${item.name}</div>
        <div class="tooltip-type">${item.type}</div>
        <div class="tooltip-desc">${item.desc}</div>
    `;
    tooltip.style.display = 'block';
}

function moveTooltip(tooltip, x, y) {
    // 防止溢出屏幕
    const rect = tooltip.getBoundingClientRect();
    let top = y + 15;
    let left = x + 15;

    if (left + rect.width > window.innerWidth) {
        left = x - rect.width - 15;
    }
    if (top + rect.height > window.innerHeight) {
        top = y - rect.height - 15;
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
}
