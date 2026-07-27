package com.hirehub.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "companies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    private String logo;

    private String website;

    @Column(length = 2000)
    private String description;

    private String location;

    @Column(nullable = false)
    private Long ownerId;
}
