package com.example.spay_backend.core.payment.service;

import com.example.spay_backend.core.payment.model.Payment;

import java.util.List;
import java.util.UUID;

public interface IPaymentService {
    Payment paymentSave(Payment thePayment);
    Payment paymentUpdate(Payment thePayment);
    Payment paymentDelete(Payment thePayment);
    Payment findPaymentByIdAndActive(UUID id, Boolean active);
    List<Payment> findPaymentByActive(Boolean active);

}
