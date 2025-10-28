package com.example.spay_backend.core.payment.service;

import com.example.spay_backend.core.invoice.model.Invoice;
import com.example.spay_backend.core.invoice.service.IInvoiceService;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.payment.repository.IPaymentRepository;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements IPaymentService {

    private final IPaymentRepository paymentRepository;
    private  final IInvoiceService invoiceService;

    @Override
    public Payment paymentSave(Payment thePayment) {
        Payment savePayment = paymentRepository.save(thePayment);

        Invoice theInvoice = new Invoice();
        theInvoice.setPayment(savePayment);
        theInvoice.setInvoiceNumber(generateInvoiceNumber());
        invoiceService.saveInvoice(theInvoice);

        return savePayment;

    }
    public String generateInvoiceNumber(){
        return  "INV-" + LocalDate.now().toString().replace("-","") +"-"+ (int)(Math.random()*100000);
    }

    @Override
    public Payment paymentUpdate(Payment thePayment) {
       Payment foundPayment = findPaymentByIdAndActive(thePayment.getId(), Boolean.TRUE);
       if(!Objects.isNull(foundPayment)){
           foundPayment.setProducer(thePayment.getProducer());
           foundPayment.setServices(thePayment.getServices());
           foundPayment.setPaymentDate(thePayment.getPaymentDate());
           foundPayment.setPaymentStatus(thePayment.getPaymentStatus());
           foundPayment.setAmount(thePayment.getAmount());
           foundPayment.setClientName(thePayment.getClientName());
           foundPayment.setClientPhoneNumber(thePayment.getClientPhoneNumber());
           return paymentRepository.save(foundPayment);
       }
        throw new ObjectNotFoundException(Payment.class,"Payment not found");
    }

    @Override
    public Payment paymentDelete(Payment thePayment) {
        Payment foundPayment = findPaymentByIdAndActive(thePayment.getId(), Boolean.TRUE);
        if(!Objects.isNull(foundPayment)){
            foundPayment.setActive(Boolean.FALSE);
            return paymentRepository.save(foundPayment);
        }
        throw new ObjectNotFoundException(Payment.class,"Payment not found");
    }

    @Override
    public Payment findPaymentByIdAndActive(UUID id, Boolean active) {
        Payment thePayment = paymentRepository.findPaymentByIdAndActive(id, Boolean.TRUE)
                .orElseThrow(() -> new ObjectNotFoundException(Payment.class,"Payment not found"));
        return thePayment;
    }

    @Override
    public List<Payment> findPaymentByActive(Boolean active) {
        return paymentRepository.findPaymentByActive(active);
    }
}
