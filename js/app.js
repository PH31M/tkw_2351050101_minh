import { loadData, luuVaoMay } from "./store.js";

const el = {};

const state = {
    records: [],
    query: "",
    className: "all",
    status: "all",
    sort: "score-desc",
    loading: true,
    error: ""
};

const sorters = {
    "score-desc": (a, b) => Number(b.averageScore) - Number(a.averageScore),
    "score-asc": (a, b) => Number(a.averageScore) - Number(b.averageScore),
    "name-asc": (a, b) => a.fullName.localeCompare(b.fullName, "vi")
};

function normalize(value) {
    return String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function getScoreStatus(score) {
    const numericScore = Number(score);

    if (numericScore >= 8) {
        return {
            key: "good",
            label: "Tốt",
            className: "bg-green-100 text-green-800"
        };
    }

    if (numericScore >= 5) {
        return {
            key: "pass",
            label: "Đạt",
            className: "bg-yellow-100 text-yellow-800"
        };
    }

    return {
        key: "support",
        label: "Cần hỗ trợ",
        className: "bg-red-100 text-red-800"
    };
}

function buildRow(record) {
    const row = el.template.content.firstElementChild.cloneNode(true);
    const status = getScoreStatus(record.averageScore);

    row.dataset.id = record.id;

    row.querySelector('[data-cell="id"]').textContent = record.studentCode;
    row.querySelector('[data-cell="fullName"]').textContent = record.fullName;
    row.querySelector('[data-cell="className"]').textContent = record.className;
    row.querySelector('[data-cell="email"]').textContent = record.email;
    row.querySelector('[data-cell="averageScore"]').textContent = Number(record.averageScore).toFixed(1);

    const statusElement = row.querySelector('[data-cell="status"]');
    statusElement.textContent = status.label;
    statusElement.className = `inline-flex rounded-pill px-3 py-1 text-xs font-bold ${status.className}`;

    return row;
}


function visibleRecords() {
    const query = normalize(state.query);
    const sorter = sorters[state.sort] ?? sorters["score-desc"];

    return state.records
        .filter((record) => {
            return state.className === "all" || record.className === state.className;
        })
        .filter((record) => {
            return state.status === "all" || getScoreStatus(record.averageScore).key === state.status;
        })
        .filter((record) => {
            if (!query) {
                return true;
            }

            const searchableText = normalize([
                record.studentCode,
                record.fullName,
                record.className,
                record.email
            ].join(" "));

            return searchableText.includes(query);
        })
        .slice()
        .sort(sorter);
}


function render() {
    const hasError = Boolean(state.error);
    const list = state.loading || hasError ? [] : visibleRecords();
    const hasRecords = list.length > 0;
    const booleanState = Boolean(state.error);

    el.searchInput.value = state.query;
    el.classFilter.value = state.className;
    el.statusFilter.value = state.status;
    el.sortSelect.value = state.sort;

    el.loadingState.hidden = !state.loading;
    el.errorState.hidden = state.loading || !hasError;
    el.table.hidden = state.loading || booleanState || !hasRecords;
    el.emptyState.hidden = state.loading || booleanState || hasRecords;

    el.recordBody.replaceChildren(...list.map(buildRow));

    el.recordCount.textContent = state.loading
        ? "Đang tải dữ liệu..."
        : hasError
            ? "Không thể tải dữ liệu"
            : `Đang hiển thị ${list.length} / ${state.records.length} sinh viên`;
}

async function loadRecords() {
    state.loading = true;
    state.error = null;

    render();

    try {
        state.records = await loadData();
    } catch (error) {
        state.error = `Không tải được dữ liệu: ${error.message}`;
    } finally {
        state.loading = false;
        render();
    }
}

function deleteRecord(id) {
    const record = state.records.find((item) => String(item.id) === String(id));
    const confirmed = window.confirm(`Bạn có chắc muốn xóa sinh viên "${record.fullName}" không?`);

    if (!record) {
        return;
    }
    if (!confirmed) {
        return;
    }

    state.records = state.records.filter((item) => String(item.id) !== String(id));
    luuVaoMay(state.records);
    render();
}


el.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
});

el.classFilter.addEventListener("change", (event) => {
    state.className = event.target.value;
    render();
});

el.statusFilter.addEventListener("change", (event) => {
    state.status = event.target.value;
    render();
});

el.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
});

el.resetButton.addEventListener("click", () => {
    state.query = "";
    state.className = "all";
    state.status = "all";
    state.sort = "score-desc";
    render();
});

el.recordBody.addEventListener("click", (event) => {
    const deleteButton = event.target.closest('[data-action="delete"]');

    if (!deleteButton) {
        return;
    }

    const row = deleteButton.closest("tr");
    deleteRecord(row.dataset.id);
});

function traPhanTu() {
    Object.assign(el, {
        searchInput: document.getElementById("record-search"),
        classFilter: document.getElementById("class-filter"),
        statusFilter: document.getElementById("status-filter"),
        sortSelect: document.getElementById("record-sort"),
        resetButton: document.getElementById("reset-search"),
        loadingState: document.getElementById("state-loading"),
        dataState: document.getElementById("state-data"),
        recordBody: document.getElementById("record-body"),
        recordCount: document.getElementById("record-count"),
        emptyState: document.getElementById("state-empty"),
        errorState: document.getElementById("state-error"),
        errorMessage: document.getElementById("error-message"),
        template: document.getElementById("row-template")
    });
}

traPhanTu();
loadRecords();