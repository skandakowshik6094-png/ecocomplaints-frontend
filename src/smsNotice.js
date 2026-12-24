export default function smsNotice(status) {
  switch (status) {
    case 'accepted': return 'SMS accepted by the provider for delivery.';
    case 'quota': return 'SMS skipped because the free daily limit was reached.';
    case 'invalid': return 'SMS skipped because no valid Indian mobile number is on file.';
    case 'disabled': return 'SMS notifications are disabled.';
    default: return 'SMS submission could not be confirmed.';
  }
}
