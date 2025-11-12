import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class HistoryPage implements OnInit {
  milestones = [
    {
      year: '2015',
      title: 'The Beginning',
      description: 'Chowly was founded in a small kitchen with a mission to create healthy, affordable dog food for our beloved Golden Retriever, Max.',
      icon: 'rocket',
      color: 'primary'
    },
    {
      year: '2016',
      title: 'First Product Launch',
      description: 'Successfully launched our first line of premium dog food, focusing on natural ingredients and balanced nutrition.',
      icon: 'gift',
      color: 'success'
    },
    {
      year: '2017',
      title: 'Expansion',
      description: 'Opened our first production facility and expanded our team to meet growing demand across Metro Manila.',
      icon: 'business',
      color: 'warning'
    },
   
    {
      year: '2020',
      title: 'Going Digital',
      description: 'Launched our e-commerce platform, making it easier for pet owners nationwide to access our products.',
      icon: 'phone-portrait',
      color: 'secondary'
    },
    {
      year: '2022',
      title: 'Community Impact',
      description: 'Started our "Feed a Paw" program, donating meals to shelter dogs across the Philippines.',
      icon: 'heart',
      color: 'danger'
    },
    {
      year: '2024',
      title: 'Innovation Continues',
      description: 'Introduced new specialized formulas for different breeds and life stages, backed by veterinary research.',
      icon: 'flask',
      color: 'primary'
    },
    {
      year: '2025',
      title: 'Growing Strong',
      description: 'Today, we proudly serve over 50,000 happy dogs and continue to innovate for better pet nutrition.',
      icon: 'trophy',
      color: 'success'
    }
  ];

  values = [
    {
      title: 'Quality First',
      description: 'We use only premium, natural ingredients in every product we create.',
      icon: 'checkmark-circle',
      color: 'success'
    },
    {
      title: 'Affordable Excellence',
      description: 'Premium nutrition should be accessible to every dog owner.',
      icon: 'cash',
      color: 'warning'
    },
    {
      title: 'Sustainability',
      description: 'We\'re committed to eco-friendly practices and sustainable sourcing.',
      icon: 'leaf',
      color: 'success'
    },
    {
      title: 'Innovation',
      description: 'Continuously researching and developing better formulas for your pets.',
      icon: 'bulb',
      color: 'tertiary'
    },
    {
      title: 'Community Care',
      description: 'Giving back to the community through our shelter donation programs.',
      icon: 'people',
      color: 'primary'
    },
    {
      title: 'Transparency',
      description: 'Complete honesty about our ingredients, processes, and practices.',
      icon: 'eye',
      color: 'secondary'
    }
  ];

  stats = [
    {
      number: '',
      label: 'Happy Dogs Fed',
      icon: 'paw',
      color: 'primary'
    },
    {
      number: '10+',
      label: 'Years of Excellence',
      icon: 'time',
      color: 'success'
    },
    {
      number: '15+',
      label: 'Product Varieties',
      icon: 'nutrition',
      color: 'warning'
    },
    {
      number: '100%',
      label: 'Natural Ingredients',
      icon: 'leaf',
      color: 'success'
    }
  ];

  constructor() {}

  ngOnInit() {}
}