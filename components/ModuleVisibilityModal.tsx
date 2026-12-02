import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export type MenuVisibilityMap = Record<string, boolean>;

export const DOCUMENT_CHILD_KEYS = [
  'document_cabinet',
  'document_storage_categories',
] as const;

export const RETURN_INVITE_CHILD_KEYS = [
  'proactive_reminders',
  'customer_segments',
] as const;

export const CRM_DIRECT_CHILD_KEYS = [
  'potential_customers',
  'return_invite_group',
  'customer_bookings',
  'customers',
  'discount_management',
  'service_quality',
  'feedback',
] as const;

export const CRM_ALL_DESCENDANT_KEYS = [
  'potential_customers',
  'return_invite_group',
  'proactive_reminders',
  'customer_segments',
  'customer_bookings',
  'customers',
  'discount_management',
  'service_quality',
  'feedback',
] as const;

export const HRM_CHILD_KEYS = [
  'employee_list',
  'labor_list',
  'department_list',
  'position_list',
  'salary_grade_list',
  'contract_type_list',
  'salary_rule_group',
  'salary_structure',
  'insurance_tax_params',
  'payroll_period',
  'payroll_table',
] as const;

export const DEFAULT_MENU_VISIBILITY: MenuVisibilityMap = {
  repair_service: true,
  commercial_sales: true,
  documents_group: true,
  document_cabinet: true,
  document_storage_categories: true,
  crm_group: true,
  potential_customers: true,
  return_invite_group: true,
  proactive_reminders: true,
  customer_segments: true,
  customer_bookings: true,
  customers: true,
  discount_management: true,
  service_quality: true,
  feedback: true,
  hrm_group: true,
  employee_list: true,
  labor_list: true,
  department_list: true,
  position_list: true,
  salary_grade_list: true,
  contract_type_list: true,
  salary_rule_group: true,
  salary_structure: true,
  insurance_tax_params: true,
  payroll_period: true,
  payroll_table: true,
  categories: true,
};

interface ModuleVisibilityModalProps {
  isOpen: boolean;
  visibility: MenuVisibilityMap;
  onClose: () => void;
  onConfirm: (nextVisibility: MenuVisibilityMap) => void;
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  readOnly?: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  ariaLabel,
  readOnly = false,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    aria-readonly={readOnly || undefined}
    disabled={readOnly}
    onClick={readOnly ? undefined : onChange}
    className={`relative inline-flex h-[18px] w-[34px] shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]/40 ${
      readOnly ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
    } ${
      checked ? 'bg-[#1A73E8]' : 'bg-gray-300'
    }`}
  >
    <span
      className={`inline-block h-[14px] w-[14px] transform rounded-full bg-white shadow-xs transition-transform ${
        checked ? 'translate-x-[18px]' : 'translate-x-[2px]'
      }`}
    />
  </button>
);

export const ModuleVisibilityModal: React.FC<ModuleVisibilityModalProps> = ({
  isOpen,
  visibility,
  onClose,
  onConfirm,
}) => {
  const [draft, setDraft] = useState<MenuVisibilityMap>(() => ({
    ...DEFAULT_MENU_VISIBILITY,
    ...visibility,
    categories: true,
  }));

  useEffect(() => {
    if (isOpen) {
      setDraft({
        ...DEFAULT_MENU_VISIBILITY,
        ...visibility,
        categories: true,
      });
    }
  }, [isOpen, visibility]);

  if (!isOpen) return null;

  const isOn = (key: string) => (key === 'categories' ? true : draft[key] !== false);

  const toggleStandalone = (key: string) => {
    if (key === 'categories') return;
    setDraft((prev) => ({
      ...prev,
      [key]: !(prev[key] !== false),
    }));
  };

  const toggleDocumentsGroup = () => {
    const nextVal = !isOn('documents_group');
    setDraft((prev) => {
      const next = { ...prev, documents_group: nextVal };
      DOCUMENT_CHILD_KEYS.forEach((k) => {
        next[k] = nextVal;
      });
      return next;
    });
  };

  const toggleDocumentChild = (key: (typeof DOCUMENT_CHILD_KEYS)[number]) => {
    setDraft((prev) => {
      const nextVal = !(prev[key] !== false);
      const next = { ...prev, [key]: nextVal };
      next.documents_group = DOCUMENT_CHILD_KEYS.some((k) => next[k] !== false);
      return next;
    });
  };

  const toggleCrmGroup = () => {
    const nextVal = !isOn('crm_group');
    setDraft((prev) => {
      const next = { ...prev, crm_group: nextVal };
      CRM_ALL_DESCENDANT_KEYS.forEach((k) => {
        next[k] = nextVal;
      });
      return next;
    });
  };

  const toggleReturnInviteGroup = () => {
    const nextVal = !isOn('return_invite_group');
    setDraft((prev) => {
      const next = { ...prev, return_invite_group: nextVal };
      RETURN_INVITE_CHILD_KEYS.forEach((k) => {
        next[k] = nextVal;
      });
      next.crm_group = CRM_DIRECT_CHILD_KEYS.some((k) => next[k] !== false);
      return next;
    });
  };

  const toggleReturnInviteChild = (
    key: (typeof RETURN_INVITE_CHILD_KEYS)[number]
  ) => {
    setDraft((prev) => {
      const nextVal = !(prev[key] !== false);
      const next = { ...prev, [key]: nextVal };
      next.return_invite_group = RETURN_INVITE_CHILD_KEYS.some(
        (k) => next[k] !== false
      );
      next.crm_group = CRM_DIRECT_CHILD_KEYS.some((k) => next[k] !== false);
      return next;
    });
  };

  const toggleCrmDirectChild = (key: string) => {
    setDraft((prev) => {
      const nextVal = !(prev[key] !== false);
      const next = { ...prev, [key]: nextVal };
      next.crm_group = CRM_DIRECT_CHILD_KEYS.some((k) => next[k] !== false);
      return next;
    });
  };

  const toggleHrmGroup = () => {
    const nextVal = !isOn('hrm_group');
    setDraft((prev) => {
      const next = { ...prev, hrm_group: nextVal };
      HRM_CHILD_KEYS.forEach((k) => {
        next[k] = nextVal;
      });
      return next;
    });
  };

  const toggleHrmChild = (key: (typeof HRM_CHILD_KEYS)[number]) => {
    setDraft((prev) => {
      const nextVal = !(prev[key] !== false);
      const next = { ...prev, [key]: nextVal };
      next.hrm_group = HRM_CHILD_KEYS.some((k) => next[k] !== false);
      return next;
    });
  };

  const hrmItems: { key: (typeof HRM_CHILD_KEYS)[number]; label: string }[] = [
    { key: 'employee_list', label: 'Danh sách Nhân sự' },
    { key: 'labor_list', label: 'Hồ sơ Hợp đồng' },
    { key: 'department_list', label: 'Phòng ban / Bộ phận' },
    { key: 'position_list', label: 'Chức vụ / Vị trí' },
    { key: 'salary_grade_list', label: 'Thang bảng Lương' },
    { key: 'contract_type_list', label: 'Loại hợp đồng' },
    { key: 'salary_rule_group', label: 'Nhóm quy tắc Lương' },
    { key: 'salary_structure', label: 'Cấu trúc Lương' },
    { key: 'insurance_tax_params', label: 'Tham số BHXH & Thuế' },
    { key: 'payroll_period', label: 'Kỳ tính Lương' },
    { key: 'payroll_table', label: 'Bảng lương' },
  ];

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/50 flex items-center justify-center p-4 overflow-hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between bg-white shrink-0">
          <h2 className="text-base font-bold text-gray-900">
            Ẩn / Hiện Phân hệ
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body: 3-column layout, zero horizontal & vertical scrollbars */}
        <div className="p-4 grid grid-cols-3 gap-3.5 items-stretch overflow-hidden bg-gray-50/70">
          {/* Column 1: Các mục độc lập & Hồ sơ & Tài liệu */}
          <div className="flex flex-col gap-3 min-w-0">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="px-3.5 py-2 bg-gray-50 border-b border-gray-200">
                <span className="text-[12.5px] font-bold text-gray-800">
                  Phân hệ chung
                </span>
              </div>
              <div className="divide-y divide-gray-100">
                <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] truncate ${
                      isOn('repair_service')
                        ? 'text-gray-900 font-medium'
                        : 'text-gray-400'
                    }`}
                  >
                    Dịch vụ sửa chữa
                  </span>
                  <ToggleSwitch
                    checked={isOn('repair_service')}
                    onChange={() => toggleStandalone('repair_service')}
                    ariaLabel="Ẩn / Hiện Dịch vụ sửa chữa"
                  />
                </div>
                <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] truncate ${
                      isOn('commercial_sales')
                        ? 'text-gray-900 font-medium'
                        : 'text-gray-400'
                    }`}
                  >
                    Bán hàng thương mại
                  </span>
                  <ToggleSwitch
                    checked={isOn('commercial_sales')}
                    onChange={() => toggleStandalone('commercial_sales')}
                    ariaLabel="Ẩn / Hiện Bán hàng thương mại"
                  />
                </div>
                <div className="px-3.5 py-2 flex items-center justify-between gap-2">
                  <span className="text-[13px] truncate text-gray-900 font-medium">
                    Danh mục
                  </span>
                  <ToggleSwitch
                    checked={true}
                    onChange={() => {}}
                    ariaLabel="Danh mục (luôn hiển thị)"
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* Hồ sơ & Tài liệu */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex-1 flex flex-col">
              <div className="px-3.5 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2">
                <span
                  className={`text-[12.5px] font-bold truncate ${
                    isOn('documents_group') ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  Hồ sơ &amp; Tài liệu
                </span>
                <ToggleSwitch
                  checked={isOn('documents_group')}
                  onChange={toggleDocumentsGroup}
                  ariaLabel="Ẩn / Hiện Hồ sơ & Tài liệu"
                />
              </div>
              <div className="divide-y divide-gray-100">
                <div className="pl-5 pr-3.5 py-2 flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] truncate ${
                      isOn('document_cabinet')
                        ? 'text-gray-800'
                        : 'text-gray-400'
                    }`}
                  >
                    Tủ lưu trữ
                  </span>
                  <ToggleSwitch
                    checked={isOn('document_cabinet')}
                    onChange={() => toggleDocumentChild('document_cabinet')}
                    ariaLabel="Ẩn / Hiện Tủ lưu trữ"
                  />
                </div>
                <div className="pl-5 pr-3.5 py-2 flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] truncate ${
                      isOn('document_storage_categories')
                        ? 'text-gray-800'
                        : 'text-gray-400'
                    }`}
                  >
                    Phân loại lưu trữ
                  </span>
                  <ToggleSwitch
                    checked={isOn('document_storage_categories')}
                    onChange={() =>
                      toggleDocumentChild('document_storage_categories')
                    }
                    ariaLabel="Ẩn / Hiện Phân loại lưu trữ"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: CRM */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col min-w-0">
            <div className="px-3.5 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2">
              <span
                className={`text-[12.5px] font-bold truncate ${
                  isOn('crm_group') ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                CRM
              </span>
              <ToggleSwitch
                checked={isOn('crm_group')}
                onChange={toggleCrmGroup}
                ariaLabel="Ẩn / Hiện CRM"
              />
            </div>
            <div className="divide-y divide-gray-100">
              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('potential_customers')
                      ? 'text-gray-800'
                      : 'text-gray-400'
                  }`}
                >
                  Khách hàng quan tâm
                </span>
                <ToggleSwitch
                  checked={isOn('potential_customers')}
                  onChange={() => toggleCrmDirectChild('potential_customers')}
                  ariaLabel="Ẩn / Hiện Khách hàng quan tâm"
                />
              </div>

              {/* Sub-group: Mời Khách quay lại */}
              <div className="bg-gray-50/50">
                <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] font-medium truncate ${
                      isOn('return_invite_group')
                        ? 'text-gray-900'
                        : 'text-gray-400'
                    }`}
                  >
                    Mời Khách quay lại
                  </span>
                  <ToggleSwitch
                    checked={isOn('return_invite_group')}
                    onChange={toggleReturnInviteGroup}
                    ariaLabel="Ẩn / Hiện Mời Khách quay lại"
                  />
                </div>
                <div className="pl-9 pr-3.5 py-[5px] border-t border-gray-100 flex items-center justify-between gap-2">
                  <span
                    className={`text-[12.5px] truncate ${
                      isOn('proactive_reminders')
                        ? 'text-gray-700'
                        : 'text-gray-400'
                    }`}
                  >
                    Lịch nhắc chủ động
                  </span>
                  <ToggleSwitch
                    checked={isOn('proactive_reminders')}
                    onChange={() =>
                      toggleReturnInviteChild('proactive_reminders')
                    }
                    ariaLabel="Ẩn / Hiện Lịch nhắc chủ động"
                  />
                </div>
                <div className="pl-9 pr-3.5 py-[5px] border-t border-gray-100 flex items-center justify-between gap-2">
                  <span
                    className={`text-[12.5px] truncate ${
                      isOn('customer_segments')
                        ? 'text-gray-700'
                        : 'text-gray-400'
                    }`}
                  >
                    Phân khúc Khách hàng
                  </span>
                  <ToggleSwitch
                    checked={isOn('customer_segments')}
                    onChange={() =>
                      toggleReturnInviteChild('customer_segments')
                    }
                    ariaLabel="Ẩn / Hiện Phân khúc Khách hàng"
                  />
                </div>
              </div>

              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('customer_bookings')
                      ? 'text-gray-800'
                      : 'text-gray-400'
                  }`}
                >
                  Lịch hẹn Khách đặt
                </span>
                <ToggleSwitch
                  checked={isOn('customer_bookings')}
                  onChange={() => toggleCrmDirectChild('customer_bookings')}
                  ariaLabel="Ẩn / Hiện Lịch hẹn Khách đặt"
                />
              </div>

              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('customers') ? 'text-gray-800' : 'text-gray-400'
                  }`}
                >
                  Khách hàng
                </span>
                <ToggleSwitch
                  checked={isOn('customers')}
                  onChange={() => toggleCrmDirectChild('customers')}
                  ariaLabel="Ẩn / Hiện Khách hàng"
                />
              </div>

              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('discount_management')
                      ? 'text-gray-800'
                      : 'text-gray-400'
                  }`}
                >
                  Quản lý chiết khấu
                </span>
                <ToggleSwitch
                  checked={isOn('discount_management')}
                  onChange={() => toggleCrmDirectChild('discount_management')}
                  ariaLabel="Ẩn / Hiện Quản lý chiết khấu"
                />
              </div>

              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('service_quality') ? 'text-gray-800' : 'text-gray-400'
                  }`}
                >
                  Đánh giá chất lượng dịch vụ
                </span>
                <ToggleSwitch
                  checked={isOn('service_quality')}
                  onChange={() => toggleCrmDirectChild('service_quality')}
                  ariaLabel="Ẩn / Hiện Đánh giá chất lượng dịch vụ"
                />
              </div>

              <div className="pl-5 pr-3.5 py-[6px] flex items-center justify-between gap-2">
                <span
                  className={`text-[13px] truncate ${
                    isOn('feedback') ? 'text-gray-800' : 'text-gray-400'
                  }`}
                >
                  Phản ánh
                </span>
                <ToggleSwitch
                  checked={isOn('feedback')}
                  onChange={() => toggleCrmDirectChild('feedback')}
                  ariaLabel="Ẩn / Hiện Phản ánh"
                />
              </div>
            </div>
          </div>

          {/* Column 3: HRM */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col min-w-0">
            <div className="px-3.5 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2">
              <span
                className={`text-[12.5px] font-bold truncate ${
                  isOn('hrm_group') ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                HRM
              </span>
              <ToggleSwitch
                checked={isOn('hrm_group')}
                onChange={toggleHrmGroup}
                ariaLabel="Ẩn / Hiện HRM"
              />
            </div>
            <div className="divide-y divide-gray-100">
              {hrmItems.map((item) => (
                <div
                  key={item.key}
                  className="pl-5 pr-3.5 py-[5px] flex items-center justify-between gap-2"
                >
                  <span
                    className={`text-[13px] truncate ${
                      isOn(item.key) ? 'text-gray-800' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </span>
                  <ToggleSwitch
                    checked={isOn(item.key)}
                    onChange={() => toggleHrmChild(item.key)}
                    ariaLabel={`Ẩn / Hiện ${item.label}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-200 bg-white flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => onConfirm({ ...draft, categories: true })}
            className="px-5 py-1.5 text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors cursor-pointer"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};
