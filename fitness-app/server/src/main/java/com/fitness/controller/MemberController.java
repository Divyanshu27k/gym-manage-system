package com.fitness.controller;

import com.fitness.model.Member;
import com.fitness.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "*") // Allows API calls from the React frontend
public class MemberController {

    @Autowired
    private MemberRepository memberRepository;

    @GetMapping
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }

    @PostMapping
    public Member createMember(@RequestBody Member member) {
        if (member.getJoinDate() == null) {
            member.setJoinDate(java.time.LocalDate.now());
        }
        return memberRepository.save(member);
    }

    @PutMapping("/{id}")
    public Member updateMember(@PathVariable Long id, @RequestBody Member memberDetails) {
        return memberRepository.findById(id).map(member -> {
            member.setName(memberDetails.getName());
            member.setEmail(memberDetails.getEmail());
            member.setPlan(memberDetails.getPlan());
            member.setStatus(memberDetails.getStatus());
            member.setWeight(memberDetails.getWeight());
            if (memberDetails.getImage() != null) {
                member.setImage(memberDetails.getImage());
            }
            return memberRepository.save(member);
        }).orElseThrow(() -> new RuntimeException("Member not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteMember(@PathVariable Long id) {
        memberRepository.deleteById(id);
    }
}
