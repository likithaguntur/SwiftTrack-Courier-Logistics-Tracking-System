
package com.courier.courier_tracking.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.courier.courier_tracking.entity.Shipment;
import com.courier.courier_tracking.entity.TrackingHistory;

public interface TrackingHistoryRepository
        extends JpaRepository<TrackingHistory, Long> {

    // Get shipment history from oldest to newest
    List<TrackingHistory> findByShipmentOrderByTimestampAsc(
            Shipment shipment);

}
