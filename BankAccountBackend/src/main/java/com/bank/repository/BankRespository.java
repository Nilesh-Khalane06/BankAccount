package com.bank.repository;

import com.bank.entity.Bank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BankRespository  extends JpaRepository<Bank,Long> {
}
