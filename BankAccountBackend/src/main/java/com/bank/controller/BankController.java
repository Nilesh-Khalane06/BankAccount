package com.bank.controller;

import com.bank.entity.Bank;
import com.bank.service.BankService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class BankController {
    @Autowired
    private BankService bankService;

    @PostMapping("/save")
    public ResponseEntity<Bank> createAccount(@RequestBody Bank bank){
        Bank account = bankService.createAccount(bank);
        return new ResponseEntity<>(account, HttpStatus.OK);
    }
    @GetMapping("/view/{id}")
    public ResponseEntity<Bank> viewById(@PathVariable long id){
        Bank viewById = bankService.viewById(id);
        return new ResponseEntity<>(viewById,HttpStatus.OK);
    }

    @PutMapping("update/{id}")
    public ResponseEntity<String> updateAccount(@RequestBody  Bank bank,@PathVariable long id){
        return new ResponseEntity<>(bankService.updateBalanceById(id,bank),HttpStatus.OK);

    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteAccount(@PathVariable long id){
        return new ResponseEntity<>(bankService.deleteById(id),HttpStatus.OK);

    }
    @GetMapping("/getAll")
    public ResponseEntity<Page<Bank>> getAllAccounts(@RequestParam(defaultValue = "0")int page,@RequestParam(defaultValue = "5")int value)
    {
        Page<Bank> allAccount = bankService.getAllAccount(page, value);
        return new ResponseEntity<>(allAccount,HttpStatus.OK);
    }
}
