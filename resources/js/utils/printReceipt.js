export function printTransactionReceipt(transaction) {
    if (!transaction || typeof window === 'undefined') {
        return;
    }

    const receiptWindow = window.open('', '_blank', 'width=420,height=840');

    if (!receiptWindow) {
        return;
    }

    const rows = (transaction.items || [])
        .map(
            (item) => `
                <tr>
                    <td style="padding:8px 0;font-size:12px;color:#0f172a;">
                        <div style="font-weight:700;">${item.name}</div>
                        <div style="font-size:11px;color:#64748b;">${item.quantity} x Rs. ${item.unit_price}</div>
                    </td>
                    <td style="padding:8px 0;text-align:right;font-size:12px;font-weight:700;color:#0f172a;">Rs. ${item.line_total}</td>
                </tr>
            `
        )
        .join('');

    receiptWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="utf-8" />
            <title>Receipt - ${transaction.order_number}</title>
            <style>
                body { font-family: Arial, sans-serif; background: #ffffff; color: #0f172a; margin: 0; padding: 24px; }
                .receipt { max-width: 340px; margin: 0 auto; }
                .center { text-align: center; }
                .logo { width: 64px; height: 64px; margin: 0 auto 12px; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }
                .logo img { width: 100%; height: 100%; object-fit: cover; }
                .title { font-size: 22px; font-weight: 800; margin: 0; }
                .sub { color: #64748b; font-size: 12px; margin: 6px 0 0; }
                .card { border: 1px solid #e2e8f0; border-radius: 16px; padding: 14px; margin-top: 16px; }
                .label { color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 6px; }
                .value { font-size: 14px; font-weight: 700; }
                table { width: 100%; border-collapse: collapse; }
                tfoot td { border-top: 1px dashed #cbd5e1; padding-top: 12px; font-size: 14px; font-weight: 800; }
                .footer { text-align: center; margin-top: 18px; color: #64748b; font-size: 11px; line-height: 1.6; }
            </style>
        </head>
        <body>
            <div class="receipt">
                <div class="center">
                    <div class="logo"><img src="${window.location.origin}/images/logo.png" alt="Zeb Food Bank" /></div>
                    <p class="title">Zeb Food Bank</p>
                    <p class="sub">Transaction Receipt</p>
                </div>

                <div class="card">
                    <div class="label">Transaction</div>
                    <div class="value">${transaction.order_number}</div>
                    <div class="sub">${transaction.placed_at || ''}</div>
                </div>

                <div class="card">
                    <div class="label">Customer</div>
                    <div class="value">${transaction.customer_name || 'Walk-in Customer'}</div>
                    <div class="sub">${transaction.customer_phone || 'Phone not provided'}</div>
                </div>

                <div class="card">
                    <table>
                        <tbody>${rows}</tbody>
                        <tfoot>
                            <tr>
                                <td>Total</td>
                                <td style="text-align:right;">Rs. ${transaction.total}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="card">
                    <div class="label">Payment Method</div>
                    <div class="value">${transaction.payment_method}</div>
                </div>

                <div class="footer">
                    Thank you for serving the customer.<br />
                    Printed from Zeb Food Bank.
                </div>
            </div>
            <script>
                window.onload = function () {
                    window.print();
                };
            </script>
        </body>
        </html>
    `);

    receiptWindow.document.close();
    receiptWindow.focus();
}
