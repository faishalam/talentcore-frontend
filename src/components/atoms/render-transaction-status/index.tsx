import { useMemo } from 'react';

type RenderTransactionStatusProps = {
  status: string;
};

const RenderTransactionStatus: React.FC<RenderTransactionStatusProps> = ({ status }) => {
  const statusClassName = useMemo(() => {
    const normalizedStatus = status?.toLowerCase();

    switch (normalizedStatus) {
      // Status States
      case 'active':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'inactive':
        return 'bg-[#fee2e2] text-[#991b1b]';
      case 'pending':
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'pending_approval':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'pending_signature':
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'pending_stamping':
        return 'bg-[#f3e8ff] text-[#7e22ce]';
      case 'stamping_failed':
        return 'bg-[#fee2e2] text-[#991b1b]';
      case 'cancelled':
        return 'bg-[#fee2e2] text-[#991b1b]';
      case 'rejected':
        return 'bg-[#fee2e2] text-[#991b1b]';

      //role
      case 'contract_editor':
        return 'bg-[#f3e8ff] text-[#7e22ce]';
      case 'contract_viewer':
        return 'bg-[#ffedd5] text-[#ea580c]';
      case 'contract_approver':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'system_admin':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'super_admin':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'merchant_admin':
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'user':
        return 'bg-[#f3e8ff] text-[#7e22ce]';
      case 'contract_signer':
        return 'bg-[#f3e8ff] text-[#7e22ce]';

      case 'revision_required':
        return 'bg-[#fee2e2] text-[#991b1b]';
      case 'approved':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'signed':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'created':
        return 'bg-[#f3f4f6] text-[#374151]';
      case 'draft':
        return 'bg-[#f3f4f6] text-[#374151]';
      case 'archive':
        return 'bg-[#f3f4f6] text-[#374151]';

      // Plan Types
      case 'basic':
        return 'bg-[#f3f4f6] text-[#374151]';
      case 'professional':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'premium':
        return 'bg-[#ede9fe] text-[#6b21a8]';
      case 'enterprise':
        return 'bg-[#fce7f3] text-[#9f1239]';

      default:
        return 'bg-[#e6e7eb] text-black';
    }
  }, [status]);

  const setText = useMemo(() => {
    const normalizedStatus = status?.toLowerCase();

    switch (normalizedStatus) {
      // Status States
      case 'active':
        return 'Active';
      case 'inactive':
        return 'Inactive';
      case 'pending':
        return 'Pending';
      case 'pending_signature':
        return 'Pending Signature';
      case 'pending_approval':
        return 'Pending Approval';
      case 'pending_stamping':
        return 'Pending Stamping';
      case 'revision_required':
        return 'Revision Required';
      case 'approved':
        return 'Approved';
      case 'signed':
        return 'Signed';
      case 'draft':
        return 'Draft';
      case 'created':
        return 'Created';
      case 'archive':
        return 'Archieve';
      case 'stamping_failed':
        return 'Stamping Failed';
      case 'cancelled':
        return 'Cancelled';
      case 'rejected':
        return 'Rejected';

      //role
      case 'contract_editor':
        return 'Contract Editor';
      case 'contract_signer':
        return 'Contract Signer';
      case 'contract_viewer':
        return 'Contract Viewer';
      case 'contract_approver':
        return 'Contract Approver';
      case 'system_admin':
        return 'Super Admin';
      case 'super_admin':
        return 'Super Admin';
      case 'merchant_admin':
        return 'Merchant Admin';
      case 'user':
        return 'User';

      // Plan Types
      case 'basic':
        return 'Basic';
      case 'professional':
        return 'Professional Plan';
      case 'premium':
        return 'Premium';
      case 'enterprise':
        return 'Enterprise';

      default:
        return status || 'Unknown';
    }
  }, [status]);

  const dotColor = useMemo(() => {
    const normalizedStatus = status?.toLowerCase();

    switch (normalizedStatus) {
      case 'active':
        return '#065f46';
      case 'inactive':
        return '#991b1b';
      case 'pending':
        return '#92400e';
      case 'trial':
        return '#1e40af';
      case 'basic':
        return '#374151';
      case 'professional':
        return '#1e40af';
      case 'premium':
        return '#6b21a8';
      case 'enterprise':
        return '#9f1239';
      case 'pending_stamping':
        return '#9333ea';
      case 'pending_approval':
        return '#1e40af';
      case 'pending_signature':
        return '#92400e';
      case 'pending_stamping':
        return '#065f46';
      case 'revision_required':
        return '#991b1b';
      case 'stamping_failed':
        return '#991b1b';
      case 'cancelled':
        return '#991b1b';
      case 'rejected':
        return '#991b1b';
      case 'approved':
        return '#065f46';
      case 'signed':
        return '#065f46';
      case 'draft':
        return '#374151';
      case 'created':
        return '#374151';
      case 'contract_editor':
        return '#9333ea';
      case 'contract_signer':
        return '#9333ea';
      case 'contract_viewer':
        return '#ea580c';
      case 'contract_approver':
        return '#1e40af';
      case 'system_admin':
        return '#065f46';
      case 'super_admin':
        return '#065f46';
      case 'merchant_admin':
        return '#92400e';
      case 'user':
        return '#7e22ce';
      default:
        return '#000000';
    }
  }, [status]);

  return (
    <small
      className={`${statusClassName} rounded-full px-2 py-1 text-xs font-medium inline-flex items-center gap-2`}
    >
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }} />
      {setText}
    </small>
  );
};

export default RenderTransactionStatus;
