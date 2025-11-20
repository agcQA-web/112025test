"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, BookOpen, Lightbulb, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

interface DeepDiveSection {
  id: string;
  title: string;
  icon: React.ElementType;
  content: string;
  insights?: string[];
}

interface DeepDiveProps {
  title?: string;
  description?: string;
  sections?: DeepDiveSection[];
  tags?: string[];
}

export default function DeepDive({
  title = "Understanding Modern Web Development",
  description = "A comprehensive exploration of key concepts, best practices, and emerging trends in web development.",
  tags = ["React", "Next.js", "TypeScript", "Performance"],
  sections = [
    {
      id: "overview",
      title: "Overview",
      icon: BookOpen,
      content: "Modern web development has evolved significantly over the past decade. Today's developers work with powerful frameworks, sophisticated tooling, and a rich ecosystem of libraries that enable rapid development of complex applications. Understanding the fundamentals while staying current with emerging trends is crucial for success.",
      insights: [
        "Component-based architecture dominates modern frameworks",
        "Server-side rendering improves performance and SEO",
        "TypeScript adoption continues to grow across the industry"
      ]
    },
    {
      id: "key-concepts",
      title: "Key Concepts",
      icon: Lightbulb,
      content: "At the heart of modern web development are several core concepts: component composition, state management, reactive programming, and performance optimization. These principles guide how we structure applications, manage data flow, and deliver exceptional user experiences. Mastering these concepts provides a solid foundation for building scalable applications.",
      insights: [
        "Composition over inheritance for flexible component design",
        "Unidirectional data flow simplifies state management",
        "Virtual DOM enables efficient UI updates"
      ]
    },
    {
      id: "best-practices",
      title: "Best Practices",
      icon: Target,
      content: "Following established best practices ensures code quality, maintainability, and team collaboration. This includes writing clean, readable code, implementing comprehensive testing strategies, optimizing for performance, and prioritizing accessibility. Code reviews, documentation, and continuous integration are essential parts of a professional development workflow.",
      insights: [
        "Write self-documenting code with clear naming conventions",
        "Implement automated testing at multiple levels",
        "Optimize bundle size and loading performance",
        "Ensure WCAG compliance for accessibility"
      ]
    },
    {
      id: "future-trends",
      title: "Future Trends",
      icon: TrendingUp,
      content: "The web development landscape continues to evolve with exciting innovations. Edge computing, AI-powered development tools, WebAssembly, and progressive web apps are shaping the future. Staying informed about these trends while maintaining focus on fundamentals positions developers for long-term success in this dynamic field.",
      insights: [
        "Edge functions bring computation closer to users",
        "AI assistants accelerate development workflows",
        "WebAssembly enables near-native performance in browsers",
        "PWAs blur the line between web and native apps"
      ]
    }
  ]
}: DeepDiveProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["overview"]));

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="bg-background min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{description}</p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="px-3 py-1">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section) => {
            const isExpanded = expandedSections.has(section.id);
            const Icon = section.icon;

            return (
              <Card key={section.id} className="border-border">
                <CardHeader 
                  className="cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{section.title}</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon">
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>

                {isExpanded && (
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>

                    {section.insights && section.insights.length > 0 && (
                      <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-border">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Lightbulb className="h-4 w-4 text-primary" />
                          Key Insights
                        </h4>
                        <ul className="space-y-2">
                          {section.insights.map((insight, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{insight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Footer CTA */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">Ready to dive deeper?</h3>
                <p className="text-sm text-muted-foreground">
                  Explore more resources and advanced topics
                </p>
              </div>
              <Button size="lg" className="whitespace-nowrap">
                Continue Learning
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
