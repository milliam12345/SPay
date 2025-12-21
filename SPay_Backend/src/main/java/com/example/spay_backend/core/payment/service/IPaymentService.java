package com.example.spay_backend.core.payment.service;

import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.util.payment.EPayment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Date;
import java.util.List;
import java.util.UUID;

public interface IPaymentService {
    Payment paymentSave(Payment thePayment);
    Payment paymentUpdate(Payment thePayment);
    Payment paymentDelete(Payment thePayment);
    Payment findPaymentByIdAndActive(UUID id, Boolean active);
    Page<Payment> findPaymentByActive(Boolean active, Pageable pageable);
    long countAllLocationByState(Boolean state);
    List<Payment> findAllByPaymentStatusAndState(EPayment paymentStatus, Boolean state);
    List<Payment> findAllByStateAndPaymentStatusAndDate(Boolean active, EPayment paymentStatus, Date start, Date end );
    List<Payment> findAllByProducer_IdAndState(UUID producerId, Boolean active);
    List<Payment> findAllByProducerAndDateAndState(UUID producerId,  Date start, Date end,  Boolean active);

    List<Payment> findAllByServices_IdAndState(UUID servicesId, Boolean active);
    List<Payment> findAllByServicesAndDateAndState(UUID producerId,  Date start, Date end,  Boolean active);



     List<Object[]> findServiceReportDate(Date start,  Date end,  Boolean active);

     List<Object[]> findProducerReportDate(Date start,  Date end,  Boolean active);

    List<Payment> finPaymentReportDate(Date start,  Date end,  Boolean active);

    double sumAmountByDateRange( Date start,  Date end,  Boolean active);

     double sumAmountToday( Boolean active);

     List<Object[]> sumSalesByDateRange(Date start,  Date end,  Boolean active);

    List<Object[]> sumSalesByWeek(Boolean active);

}
