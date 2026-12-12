import{n as e,t}from"./index-DYQwjKNY.js";var n=`{
  "generated_at": "2026-11-21T04:45:48.078022+00:00",
  "dataset": {
    "name": "synthetic-projects-v1",
    "n_questions": 122,
    "synthetic": true,
    "description": "24 synthetic project documents; retrieval metrics on the 'test' split (73 answerable questions); gold programmatically derived, not human-annotated"
  },
  "environment": {
    "llm": "mock-llm",
    "embedder": "hashing-v1:128",
    "mock": true,
    "reranker": "lexical",
    "python": "3.13.18",
    "git_commit": null,
    "repeats": 3,
    "seed": 7,
    "split": "test",
    "human_review_mode": "never",
    "abstain_confidence_threshold": 0.4669,
    "evidence_sufficiency_threshold": 0.35,
    "max_retrieval_loops": 2
  },
  "systems": [
    {
      "id": "S1",
      "name": "Dense only",
      "retrieval": {
        "precision_at_5": 0.2219,
        "recall_at_5": 0.6689,
        "ndcg_at_5": 0.5714,
        "precision_at_10": 0.1438,
        "recall_at_10": 0.8356,
        "ndcg_at_10": 0.6376,
        "mrr": 0.6188,
        "ndcg_at_10_ci_low": 0.5614,
        "ndcg_at_10_ci_high": 0.7124
      },
      "engineering": {
        "latency_mean_ms": 9.09,
        "latency_p50_ms": 8.66,
        "latency_p95_ms": 12.98,
        "llm_calls_mean": 0.0,
        "llm_calls_median": 0.0,
        "prompt_tokens_mean": 0.0,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.9607,
          "recall_at_10": 0.9667,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 8.5403
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 0.647,
          "recall_at_10": 0.8182,
          "mrr": 0.7365,
          "llm_calls": 0.0,
          "latency_ms": 8.0809
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 0.8783,
          "recall_at_10": 1.0,
          "mrr": 0.8397,
          "llm_calls": 0.0,
          "latency_ms": 10.4333
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 0.423,
          "recall_at_10": 0.7647,
          "mrr": 0.3184,
          "llm_calls": 0.0,
          "latency_ms": 8.7207
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.3769,
          "recall_at_10": 0.6765,
          "mrr": 0.3378,
          "llm_calls": 0.0,
          "latency_ms": 9.5712
        }
      }
    },
    {
      "id": "S2",
      "name": "Hybrid (RRF)",
      "retrieval": {
        "precision_at_5": 0.2959,
        "recall_at_5": 0.863,
        "ndcg_at_5": 0.824,
        "precision_at_10": 0.163,
        "recall_at_10": 0.9452,
        "ndcg_at_10": 0.8549,
        "mrr": 0.8846,
        "ndcg_at_10_ci_low": 0.8062,
        "ndcg_at_10_ci_high": 0.9003
      },
      "engineering": {
        "latency_mean_ms": 10.3,
        "latency_p50_ms": 9.85,
        "latency_p95_ms": 12.42,
        "llm_calls_mean": 0.0,
        "llm_calls_median": 0.0,
        "prompt_tokens_mean": 0.0,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.9946,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 10.0757
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 0.9028,
          "recall_at_10": 1.0,
          "mrr": 0.8788,
          "llm_calls": 0.0,
          "latency_ms": 10.6381
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 11.0158
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 0.7647,
          "recall_at_10": 1.0,
          "mrr": 0.6908,
          "llm_calls": 0.0,
          "latency_ms": 10.1573
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.6798,
          "recall_at_10": 0.7647,
          "mrr": 0.8922,
          "llm_calls": 0.0,
          "latency_ms": 9.8629
        }
      }
    },
    {
      "id": "S3",
      "name": "Hybrid + rerank",
      "retrieval": {
        "precision_at_5": 0.3151,
        "recall_at_5": 0.9178,
        "ndcg_at_5": 0.9079,
        "precision_at_10": 0.1644,
        "recall_at_10": 0.9521,
        "ndcg_at_10": 0.9208,
        "mrr": 0.9795,
        "ndcg_at_10_ci_low": 0.8883,
        "ndcg_at_10_ci_high": 0.9497
      },
      "engineering": {
        "latency_mean_ms": 12.47,
        "latency_p50_ms": 12.45,
        "latency_p95_ms": 15.22,
        "llm_calls_mean": 0.0,
        "llm_calls_median": 0.0,
        "prompt_tokens_mean": 0.0,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.9093,
          "recall_at_10": 1.0,
          "mrr": 0.9333,
          "llm_calls": 0.0,
          "latency_ms": 12.3146
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 12.9359
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 0.9716,
          "recall_at_10": 1.0,
          "mrr": 0.9615,
          "llm_calls": 0.0,
          "latency_ms": 11.9127
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 11.8394
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.7616,
          "recall_at_10": 0.7941,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 13.3769
        }
      }
    },
    {
      "id": "S4",
      "name": "Fixed strong (decompose + multi-query + rerank)",
      "retrieval": {
        "precision_at_5": 0.2904,
        "recall_at_5": 0.8744,
        "ndcg_at_5": 0.8416,
        "precision_at_10": 0.1644,
        "recall_at_10": 0.9521,
        "ndcg_at_10": 0.8731,
        "mrr": 0.9041,
        "ndcg_at_10_ci_low": 0.831,
        "ndcg_at_10_ci_high": 0.912
      },
      "engineering": {
        "latency_mean_ms": 53.42,
        "latency_p50_ms": 51.3,
        "latency_p95_ms": 76.35,
        "llm_calls_mean": 2.479,
        "llm_calls_median": 2.0,
        "prompt_tokens_mean": 84.2,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.7859,
          "recall_at_10": 1.0,
          "mrr": 0.7278,
          "llm_calls": 3.0,
          "latency_ms": 69.783
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 0.8522,
          "recall_at_10": 1.0,
          "mrr": 0.7803,
          "llm_calls": 2.2727,
          "latency_ms": 43.7084
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 0.9716,
          "recall_at_10": 1.0,
          "mrr": 0.9615,
          "llm_calls": 2.0,
          "latency_ms": 37.7129
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 2.0,
          "latency_ms": 39.424
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.7616,
          "recall_at_10": 0.7941,
          "mrr": 1.0,
          "llm_calls": 3.0,
          "latency_ms": 71.2718
        }
      }
    },
    {
      "id": "S5",
      "name": "Adaptive",
      "retrieval": {
        "precision_at_5": 0.3178,
        "recall_at_5": 0.9429,
        "ndcg_at_5": 0.8843,
        "precision_at_10": 0.174,
        "recall_at_10": 1.0,
        "ndcg_at_10": 0.9089,
        "mrr": 0.9041,
        "ndcg_at_10_ci_low": 0.8712,
        "ndcg_at_10_ci_high": 0.9423
      },
      "engineering": {
        "latency_mean_ms": 26.92,
        "latency_p50_ms": 21.82,
        "latency_p95_ms": 71.69,
        "llm_calls_mean": 0.959,
        "llm_calls_median": 1.0,
        "prompt_tokens_mean": 37.3,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.7859,
          "recall_at_10": 1.0,
          "mrr": 0.7278,
          "llm_calls": 1.0,
          "latency_ms": 22.0171
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 0.8522,
          "recall_at_10": 1.0,
          "mrr": 0.7803,
          "llm_calls": 3.4545,
          "latency_ms": 70.148
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 0.9716,
          "recall_at_10": 1.0,
          "mrr": 0.9615,
          "llm_calls": 0.0,
          "latency_ms": 12.0251
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 8.716
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.9151,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 1.0,
          "latency_ms": 32.8507
        }
      }
    },
    {
      "id": "S6",
      "name": "Adaptive + graph expansion",
      "retrieval": {
        "precision_at_5": 0.3178,
        "recall_at_5": 0.9429,
        "ndcg_at_5": 0.8843,
        "precision_at_10": 0.174,
        "recall_at_10": 1.0,
        "ndcg_at_10": 0.9089,
        "mrr": 0.9041,
        "ndcg_at_10_ci_low": 0.8712,
        "ndcg_at_10_ci_high": 0.9423
      },
      "engineering": {
        "latency_mean_ms": 36.16,
        "latency_p50_ms": 32.07,
        "latency_p95_ms": 90.6,
        "llm_calls_mean": 0.959,
        "llm_calls_median": 1.0,
        "prompt_tokens_mean": 37.3,
        "failure_rate": 0.0,
        "n_queries": 73
      },
      "by_class": {
        "comparison": {
          "n": 15,
          "ndcg_at_10": 0.7859,
          "recall_at_10": 1.0,
          "mrr": 0.7278,
          "llm_calls": 1.0,
          "latency_ms": 39.1731
        },
        "exploratory": {
          "n": 11,
          "ndcg_at_10": 0.8522,
          "recall_at_10": 1.0,
          "mrr": 0.7803,
          "llm_calls": 3.4545,
          "latency_ms": 77.3066
        },
        "factoid": {
          "n": 13,
          "ndcg_at_10": 0.9716,
          "recall_at_10": 1.0,
          "mrr": 0.9615,
          "llm_calls": 0.0,
          "latency_ms": 23.841
        },
        "lookup": {
          "n": 17,
          "ndcg_at_10": 1.0,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 0.0,
          "latency_ms": 14.6366
        },
        "multi_hop": {
          "n": 17,
          "ndcg_at_10": 0.9151,
          "recall_at_10": 1.0,
          "mrr": 1.0,
          "llm_calls": 1.0,
          "latency_ms": 37.807
        }
      }
    }
  ],
  "hypotheses": {
    "H1_quality_S5_vs_S4_ndcg10": {
      "mean_diff": 0.035742335586277776,
      "ci_low": 0.01696360667075724,
      "ci_high": 0.0577455187014381,
      "n": 73,
      "non_inferior_margin_0.02": true
    },
    "H2_cost_llm_calls": {
      "S5_mean": 0.959,
      "S4_mean": 2.479,
      "S5_median": 1,
      "S4_median": 2,
      "supported": true
    },
    "H3_latency": {
      "S5_mean_ms": 26.92,
      "S4_mean_ms": 53.42,
      "S5_p95_ms": 71.69,
      "S4_p95_ms": 76.35,
      "supported": true
    },
    "H4_lookup_S5_vs_S2_ndcg10": {
      "mean_diff": 0.2352549033233976,
      "ci_low": 0.109919157788729,
      "ci_high": 0.3664662857918088,
      "n": 17,
      "matches_or_beats": true,
      "S5_latency_ms": 8.72,
      "S3_latency_ms": 11.84,
      "S5_cheaper_than_S3_latency": true
    },
    "H5_confidence_auroc_vs_recall10_full": {
      "auroc": null,
      "n": 73,
      "n_success": 73,
      "supported": false,
      "note": "AUROC undefined if every query succeeded or failed"
    },
    "H5_posthoc_confidence_auroc_vs_gold_at_rank1": {
      "auroc": 0.48533724340175954,
      "n": 73,
      "n_success": 62,
      "note": "POST-HOC, not pre-registered: the pre-registered label (Recall@10 = 1) was degenerate on this corpus."
    },
    "per_class_wilcoxon_S5_vs_S4_ndcg10": {
      "comparison": {
        "n": 0,
        "p": 1.0,
        "note": "fewer than 6 non-zero pairs; test not informative",
        "mean_diff": 0.0,
        "p_holm": 1.0
      },
      "exploratory": {
        "n": 0,
        "p": 1.0,
        "note": "fewer than 6 non-zero pairs; test not informative",
        "mean_diff": 0.0,
        "p_holm": 1.0
      },
      "factoid": {
        "n": 0,
        "p": 1.0,
        "note": "fewer than 6 non-zero pairs; test not informative",
        "mean_diff": 0.0,
        "p_holm": 1.0
      },
      "lookup": {
        "n": 0,
        "p": 1.0,
        "note": "fewer than 6 non-zero pairs; test not informative",
        "mean_diff": 0.0,
        "p_holm": 1.0
      },
      "multi_hop": {
        "n": 12,
        "w_plus": 78.0,
        "z": 3.023679357054763,
        "p": 0.002497209551435587,
        "mean_diff": 0.1535,
        "p_holm": 0.0125
      }
    }
  },
  "generation": {
    "n_runs": 100,
    "n_errors": 0,
    "answer_contains_gold": {
      "rate": 0.75,
      "n": 88
    },
    "citation_recall": {
      "mean": 0.8864,
      "n": 88
    },
    "citation_precision": {
      "mean": 0.5805,
      "n": 88
    },
    "claims_supported_rate": {
      "mean": 1.0,
      "n": 100
    },
    "abstention_on_unanswerable": {
      "rate": 1.0,
      "n": 12
    },
    "false_abstention_on_answerable": {
      "rate": 0.0,
      "n": 88
    },
    "latency_ms_mean": 135.7,
    "by_class": {
      "comparison": {
        "answer_contains_gold": 1.0,
        "n": 22
      },
      "factoid": {
        "answer_contains_gold": 1.0,
        "n": 22
      },
      "lookup": {
        "answer_contains_gold": 1.0,
        "n": 22
      },
      "multi_hop": {
        "answer_contains_gold": 0.0,
        "n": 22
      }
    }
  },
  "classifier": {
    "accuracy": 0.8727,
    "per_class_recall": {
      "lookup": 1.0,
      "factoid": 1.0,
      "comparison": 1.0,
      "multi_hop": 1.0,
      "exploratory": 0.3636
    },
    "confusion": {
      "lookup": {
        "lookup": 22,
        "factoid": 0,
        "comparison": 0,
        "multi_hop": 0,
        "exploratory": 0
      },
      "factoid": {
        "lookup": 0,
        "factoid": 22,
        "comparison": 0,
        "multi_hop": 0,
        "exploratory": 0
      },
      "comparison": {
        "lookup": 0,
        "factoid": 0,
        "comparison": 22,
        "multi_hop": 0,
        "exploratory": 0
      },
      "multi_hop": {
        "lookup": 0,
        "factoid": 0,
        "comparison": 0,
        "multi_hop": 22,
        "exploratory": 0
      },
      "exploratory": {
        "lookup": 0,
        "factoid": 6,
        "comparison": 0,
        "multi_hop": 8,
        "exploratory": 8
      }
    },
    "note": "Labels = benchmark question class assigned at generation time (rule-based classifier vs template-derived label)."
  },
  "notes": [
    "MOCK COMPONENTS (hashing embedder and/or MockLLM): these numbers validate plumbing and the relative behaviour of retrieval strategies on a controlled synthetic corpus. They are NOT evidence of real-world quality.",
    "Synthetic template corpus; gold labels are correct by construction, not human annotated. Small corpus (24 documents)."
  ]
}`,r=()=>new Date().toISOString(),i=e=>new Date(Date.now()-e*6e4).toISOString(),a=100,o=e=>`${e}-${(++a).toString(36)}`,s=`org-demo`,c=[{id:`u-admin`,org_id:s,email:t,full_name:`Demo Admin`,role:`admin`,department:`Research`,is_active:!0},{id:`u-editor`,org_id:s,email:`editor@nexus.ai`,full_name:`Riya Sen`,role:`editor`,department:`Research`,is_active:!0},{id:`u-viewer`,org_id:s,email:`viewer@nexus.ai`,full_name:`Kabir Das`,role:`viewer`,department:`Product`,is_active:!0}],l=c[0],u=[{id:`col-papers`,name:`Transformer papers`,description:`Synthetic papers on attention variants`,is_restricted:!1},{id:`col-internal`,name:`Internal notes`,description:`Restricted lab notes`,is_restricted:!0}],d=[{id:`doc-alpha`,collection_id:`col-papers`,title:`alpha`,filename:`alpha.pdf`,doc_type:`pdf`,department:`Research`,language:`en`,status:`ready`,current_version:1,created_at:i(4300)},{id:`doc-beta`,collection_id:`col-papers`,title:`beta`,filename:`beta.pdf`,doc_type:`pdf`,department:`Research`,language:`en`,status:`ready`,current_version:1,created_at:i(4200)},{id:`doc-gamma`,collection_id:`col-papers`,title:`gamma`,filename:`gamma.pdf`,doc_type:`pdf`,department:`Research`,language:`en`,status:`ready`,current_version:1,created_at:i(4100)},{id:`doc-notes`,collection_id:`col-internal`,title:`Q4 benchmark notes`,filename:`q4-notes.md`,doc_type:`md`,department:`Research`,language:`en`,status:`ready`,current_version:2,created_at:i(900)}],f=[{id:`ch-a1`,doc:`doc-alpha`,page:1,section:`1. METHODS`,text:`The Alpha Transformer uses sparse attention over local windows. We train on the WikiText dataset using the Adam optimizer.`},{id:`ch-a2`,doc:`doc-alpha`,page:2,section:`2. RESULTS`,text:`Alpha Transformer reaches perplexity of 18.3 on WikiText.`},{id:`ch-a3`,doc:`doc-alpha`,page:2,section:`3. LIMITATIONS`,text:`Alpha Transformer suffers from quadratic memory on very long sequences. Future work remains open for hardware efficient kernels.`},{id:`ch-b1`,doc:`doc-beta`,page:1,section:`1. METHODS`,text:`The Beta Transformer builds on the Alpha Transformer with linear attention. We evaluate the Beta Transformer on the WikiText dataset.`},{id:`ch-b2`,doc:`doc-beta`,page:2,section:`2. RESULTS`,text:`Beta Transformer reaches perplexity of 21.9 on WikiText.`},{id:`ch-b3`,doc:`doc-beta`,page:2,section:`3. LIMITATIONS`,text:`A limitation of the Beta Transformer is reduced accuracy on copy tasks. Whether linear attention scales to billions of parameters is an open problem.`},{id:`ch-g1`,doc:`doc-gamma`,page:1,section:`1. METHODS`,text:`The Gamma Transformer uses convolutional token mixing and the C4 corpus.`},{id:`ch-g2`,doc:`doc-gamma`,page:2,section:`2. RESULTS`,text:`Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark.`},{id:`ch-n1`,doc:`doc-notes`,page:1,section:`Benchmarks`,text:`Hybrid retrieval with reciprocal rank fusion beat dense-only search on the synthetic benchmark. Latency stayed under 20 ms per query.`}],p=e=>d.find(t=>t.id===e),m=new Set(`the a an of on in and or to is are with for what which how does do we our by at as it its vs`.split(` `)),h=e=>e.toLowerCase().match(/[a-z0-9.]+/g)?.map(e=>e.replace(/\.$/,``)).filter(e=>e&&!m.has(e))??[];function g(e,t=5){let n=new Set(h(e)),r=f.map(e=>{let t=h(e.text+` `+p(e.doc).title),r=t.filter(e=>n.has(e)).length;return{c:e,score:n.size?r/Math.sqrt(t.length):0}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score);return(r.length?r:f.slice(0,3).map(e=>({c:e,score:.05}))).slice(0,t)}var _=e=>e.split(/(?<=\.)\s+/).filter(Boolean);function v(e,t,n){let r=p(e.doc);return{id:t,chunk_id:e.id,document_id:r.id,title:r.title,filename:r.filename,page_start:e.page,page_end:e.page,section:e.section,version:r.current_version,is_current:!0,quote:n,quotes:[n]}}var y=[[`classify`,`orchestrator`,3],[`research`,`research`,2],[`retrieve_branch`,`retrieval`,11],[`graph_branch`,`knowledge_graph`,7],[`fuse_rerank`,`retrieval`,4],[`evaluate_evidence`,`retrieval`,2],[`analyze`,`analytical`,3],[`generate`,`report`,18],[`verify_facts`,`verification`,6],[`validate_citations`,`verification`,2],[`quality`,`quality_control`,2],[`finalize`,`orchestrator`,1]],b=[],x=[];function S(e,t){let n=g(e,4),i=[],a=[];for(let{c:t}of n){let n=_(t.text).find(t=>h(t).some(t=>h(e).includes(t)))??_(t.text)[0];if(!i.some(e=>e.quote===n)&&(i.push(v(t,i.length+1,n)),a.push(`${n} [${i.length}]`),i.length===3))break}let s=x.find(e=>e.id===t)??(()=>{let t={id:o(`cv`),title:e.slice(0,60),updated_at:r(),messages:[]};return x.unshift(t),t})(),c={run_id:o(`run`),status:`completed`,conversation_id:s.id,answer:a.join(` `),answer_status:`grounded`,citations:i,verification:{supported:i.length,weak:0,unsupported:0,claims_total:i.length,claims_kept:i.length,citation_coverage:1,judge_used:!1,claims:i.map((e,t)=>({index:t,text:e.quote,status:`supported`,reason:`quote_found_in_source`,coverage:1}))},quality:{relevance:.82,completeness:.71,groundedness:1,citation_coverage:1,evidence_confidence:Math.min(.95,.45+(n[0]?.score??0)),reasons:[]},analysis:{},query_class:/compare|vs|differ/i.test(e)?`comparison`:`factoid`,intent:`answer_question`,plan:{name:`hybrid`},queries:[e],confidence:{score:.74,coverage:.86,top_score:Number((n[0]?.score??0).toFixed(3)),margin:.12},evidence:n.map(({c:e,score:t},n)=>({chunk_id:e.id,document_id:e.doc,title:p(e.doc).title,page_start:e.page,section:e.section,version:1,score:Number(t.toFixed(3)),scores:{dense:Number((t*.9).toFixed(3)),sparse:Number(t.toFixed(3)),rrf:Number((1/(60+n+1)).toFixed(4))},ranks:{dense:n+1,sparse:n+1},snippet:e.text.slice(0,140)})),graph:{seeds:[{id:`e-alpha`,name:`Alpha Transformer`,type:`MODEL`}],edges:3,documents:2},injection_sanitized:0,review:null,errors:[],trace:y.map(([e,t,n])=>({node:e,agent:t,ms:n})),llm_usage:{calls:1,prompt_tokens:412,completion_tokens:64,by_task:{generate:1}}};return s.updated_at=r(),s.messages.push({id:o(`m`),role:`user`,content:e,citations:[],verification:{},created_at:r()}),s.messages.push({id:o(`m`),role:`assistant`,content:c.answer,citations:i,verification:c.verification,created_at:r()}),b.unshift({...c,query:e,created_at:r(),error:null,next:[],state_keys:[`query`,`evidence`,`answer`,`citations`],pending_review:null}),c}S(`What dataset does the Alpha Transformer train on?`),S(`Compare the perplexity of Alpha and Beta on WikiText`);var C=[{id:`e-alpha`,name:`Alpha Transformer`,type:`MODEL`,aliases:[`Alpha`],mentions:4},{id:`e-beta`,name:`Beta Transformer`,type:`MODEL`,aliases:[`Beta`],mentions:4},{id:`e-gamma`,name:`Gamma Transformer`,type:`MODEL`,aliases:[`Gamma`],mentions:2},{id:`e-wikitext`,name:`WikiText`,type:`DATASET`,aliases:[],mentions:4},{id:`e-c4`,name:`C4`,type:`DATASET`,aliases:[`C4 corpus`],mentions:1},{id:`e-glue`,name:`GLUE`,type:`BENCHMARK`,aliases:[],mentions:1},{id:`e-sparse`,name:`sparse attention`,type:`METHOD`,aliases:[],mentions:1},{id:`e-linear`,name:`linear attention`,type:`METHOD`,aliases:[],mentions:2},{id:`e-adam`,name:`Adam`,type:`METHOD`,aliases:[`Adam optimizer`],mentions:1}],w=[[`e-alpha`,`USES`,`e-sparse`,`ch-a1`],[`e-alpha`,`TRAINED_ON`,`e-wikitext`,`ch-a1`],[`e-alpha`,`USES`,`e-adam`,`ch-a1`],[`e-beta`,`BUILDS_ON`,`e-alpha`,`ch-b1`],[`e-beta`,`USES`,`e-linear`,`ch-b1`],[`e-beta`,`EVALUATED_ON`,`e-wikitext`,`ch-b1`],[`e-gamma`,`TRAINED_ON`,`e-c4`,`ch-g1`],[`e-gamma`,`EVALUATED_ON`,`e-glue`,`ch-g2`]],T=e=>C.find(t=>t.id===e),E=e=>f.find(t=>t.id===e);function D(e,t){let n=e.toLowerCase(),r=C.filter(e=>n.includes(e.name.toLowerCase().split(` `)[0].toLowerCase())||e.aliases.some(e=>n.includes(e.toLowerCase()))),i=r.length?r:[C[0]],a={};i.forEach(e=>a[e.id]={id:e.id,name:e.name,type:e.type,depth:0});let o=[];for(let e=1;e<=t;e++)for(let[t,n,r,i]of w){let s=t in a,c=r in a;if(!(s||c)||o.some(e=>e.source_id===t&&e.target_id===r))continue;let l=s?r:t;l in a||(a[l]={id:l,name:T(l).name,type:T(l).type,depth:e});let u=E(i);o.push({source_id:t,predicate:n,target_id:r,confidence:.9,depth:e,chunk_id:i,document_id:u.doc,title:p(u.doc).title,page:u.page,evidence:u.text})}let s=new Set(o.map(e=>e.document_id));return{seeds:i.map(({id:e,name:t,type:n})=>({id:e,name:t,type:n})),nodes:a,edges:o,documents:s.size,hits:g(e,3).map(({c:e,score:t})=>({chunk_id:e.id,document_id:e.doc,title:p(e.doc).title,page_start:e.page,section:e.section,text:e.text,score:t}))}}var O={title:`Research report: transformer architectures`,topic:`transformer architectures`,generated_at:i(600),documents:[`doc-beta`,`doc-alpha`,`doc-gamma`].map(e=>({document_id:e,title:p(e).title,filename:p(e).filename,versions:[1],pages:[1,2]})),executive_summary:[{text:`The Gamma Transformer uses convolutional token mixing and the C4 corpus.`,citations:[1]},{text:`We evaluate the Beta Transformer on the WikiText dataset.`,citations:[3]},{text:`A limitation of the Beta Transformer is reduced accuracy on copy tasks.`,citations:[5]}],sections:[{id:`methods`,title:`Methodologies and Architectures`,blocks:[{type:`list`,items:[{text:`The Gamma Transformer uses convolutional token mixing and the C4 corpus.`,citations:[1]},{text:`The Alpha Transformer uses sparse attention over local windows.`,citations:[2]},{text:`The Beta Transformer builds on the Alpha Transformer with linear attention.`,citations:[3]}]}]},{id:`results`,title:`Reported Quantitative Results`,blocks:[{type:`table`,columns:[`Document`,`Reported result (verbatim)`,`Numbers`,`Page`],rows:[{cells:[`alpha`,`Alpha Transformer reaches perplexity of 18.3 on WikiText.`,`18.3`,`2`],citations:[7]},{cells:[`beta`,`Beta Transformer reaches perplexity of 21.9 on WikiText.`,`21.9`,`2`],citations:[8]},{cells:[`gamma`,`Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark.`,`71.2`,`2`],citations:[4]}]},{type:`note`,text:`Results are quoted as written. Values from different datasets, metrics or settings are not normalised and may not be comparable.`}]},{id:`limitations`,title:`Limitations`,blocks:[{type:`list`,items:[{text:`A limitation of the Beta Transformer is reduced accuracy on copy tasks.`,citations:[5]},{text:`Alpha Transformer suffers from quadratic memory on very long sequences.`,citations:[6]}]}]},{id:`gaps`,title:`Research Gaps Stated in the Sources`,blocks:[{type:`list`,items:[{text:`Future work remains open for hardware efficient kernels.`,citations:[6]},{text:`Whether linear attention scales to billions of parameters is an open problem.`,citations:[5]}]}]}],citations:[v(E(`ch-g1`),1,`The Gamma Transformer uses convolutional token mixing and the C4 corpus.`),v(E(`ch-a1`),2,`The Alpha Transformer uses sparse attention over local windows.`),v(E(`ch-b1`),3,`We evaluate the Beta Transformer on the WikiText dataset.`),v(E(`ch-g2`),4,`Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark.`),v(E(`ch-b3`),5,`A limitation of the Beta Transformer is reduced accuracy on copy tasks.`),v(E(`ch-a3`),6,`Alpha Transformer suffers from quadratic memory on very long sequences.`),v(E(`ch-a2`),7,`Alpha Transformer reaches perplexity of 18.3 on WikiText.`),v(E(`ch-b2`),8,`Beta Transformer reaches perplexity of 21.9 on WikiText.`)],verification:{claims_total:14,claims_kept:14,unsupported_removed:[],dropped_at_final_check:[]},coverage_notes:[`3 document(s) analysed from 3 with retrieved evidence.`],method:{statement:`Extractive report built from retrieved, page-cited evidence; every number and quote checked against its source.`,llm:`mock-llm`,reranker:`lexical`,warning:`Generated in offline mock mode: the language model only extracts sentences, so this report does not reflect real model quality.`}},k=[{id:`rep-1`,title:O.title,topic:O.topic,status:`completed`,progress:[{step:`retrieve`,detail:`3 documents`,at:i(601)},{step:`verify`,detail:`14/14 claims kept`,at:i(600)}],error:null,content:O,created_at:i(602),updated_at:i(600)}],A=[{id:`mem-1`,kind:`preference`,scope_id:`u-admin`,key:`answer_style`,value:`concise`,expires_at:null,updated_at:i(1200)},{id:`mem-2`,kind:`preference`,scope_id:`u-admin`,key:`default_collection`,value:`Transformer papers`,expires_at:null,updated_at:i(1100)}],j=[{id:`ctx-1`,name:`Attention efficiency survey`,goal:`Collect evidence on memory cost of attention variants`,pinned:[`doc-alpha`,`doc-beta`],findings:[{id:`f-1`,hidden:!1,title:`alpha`,quote:`Alpha Transformer suffers from quadratic memory on very long sequences.`,note:`Key motivation`,page_start:2,document_id:`doc-alpha`,chunk_id:`ch-a3`}]}],M=[[`auth.login`,`u-admin`,null,5],[`document.upload`,`u-editor`,`doc-notes`,900],[`report.create`,`u-admin`,`rep-1`,602],[`collection.access_grant`,`u-admin`,`col-internal`,1500],[`policy.pii_redacted`,null,`doc-notes`,899]].map(([e,t,n,r],a)=>({id:`au-${a}`,action:e,user_id:t,resource:n,detail:{},created_at:i(r)})),N=[{id:`con-drive`,name:`Research Drive`,kind:`google_drive`,collection_id:`col-papers`,acl_mode:`strict`,enabled:!0,interval_minutes:60,last_sync_at:i(45),has_cursor:!0,last_run:{id:`cr-1`,status:`completed`,stats:{added:3,updated:0,deleted:0,skipped:1},error:null,started_at:i(46),finished_at:i(45)}}];function P(e){let t=g(e,2),n=[{id:`s1`,wave:1,tool:`search`,purpose:`Find evidence for the goal`,args:{query:e},depends_on:[],ok:!0,error:null,ms:12,summary:`${t.length} passages`},{id:`s2`,wave:1,tool:`graph`,purpose:`Find related entities`,args:{query:e,depth:2},depends_on:[],ok:!0,error:null,ms:8,summary:`3 relations`},{id:`s3`,wave:2,tool:`calculator`,purpose:`Compare reported numbers`,args:{expression:`21.9 - 18.3`},depends_on:[`s1`],ok:!0,error:null,ms:1,summary:`3.6`}],r=t.map(({c:e},t)=>({id:t+1,title:p(e.doc).title,filename:p(e.doc).filename,page_start:e.page,quote:_(e.text)[0]}));return{id:o(`ag`),goal:e,status:`completed`,error:null,result:{answer:r.map(e=>`${e.quote} [${e.id}]`).join(` `),answer_status:`grounded`,citations:r,steps:n,planner:[`rule`],stopped_reason:`goal_answered`,budget:{steps_used:3,max_steps:8,waves_used:2,max_waves:4},computations:[{expression:`21.9 - 18.3`,result:3.6}]}}}var F=class{status;body;constructor(e,t){this.status=e,this.body=t}},I=e=>new F(200,e),L=()=>new F(404,{error:{code:`not_found`,message:`Not found in the demo dataset`}}),R=()=>new F(403,{error:{code:`demo_read_only`,message:`This action is disabled in the static demo. Run the full stack to try it.`}});function z(a,s,m,_){let v=e=>e.exec(s),y,O=a===`GET`,z=a===`POST`;if(z&&s===`/auth/login`){let n=c.find(e=>e.email===_.email);return n?(l=n,I({access_token:`demo.${n.id}`,token_type:`bearer`,expires_in:3600})):new F(401,{error:{code:`invalid_credentials`,message:`Use ${t} / ${e}`}})}if(z&&s===`/auth/register`)return R();if(O&&s===`/auth/me`)return I(l);if(z&&s===`/auth/users`)return R();if(O&&s===`/collections`)return I(u);if(z&&(s===`/collections`||/\/access$/.test(s)))return R();if(O&&s===`/documents`)return I(d.filter(e=>!m.get(`collection_id`)||e.collection_id===m.get(`collection_id`)));if(y=v(/^\/documents\/([^/]+)$/))return O?d.some(e=>e.id===y[1])?I(p(y[1])):L():R();if(O&&(y=v(/^\/documents\/([^/]+)\/job$/)))return I({id:`job-${y[1]}`,document_id:y[1],status:`succeeded`,stage:`done`,attempts:1,max_attempts:3,error:null});if(O&&(y=v(/^\/documents\/([^/]+)\/chunks$/))){let e=0;return I(f.filter(e=>e.doc===y[1]).map((t,n)=>{let r=e;return e+=t.text.length+1,{id:t.id,level:`child`,kind:`text`,ordinal:n,text:t.text,page_start:t.page,page_end:t.page,section:t.section,char_start:r,char_end:r+t.text.length,token_count:h(t.text).length+4,version:1,is_current:!0}}))}if(O&&v(/^\/documents\/[^/]+\/figures$/))return I([]);if(z&&v(/^\/collections\/[^/]+\/documents$/))return R();if(z&&s===`/search`){let e=String(_.query??``);return I({mode:String(_.mode??`hybrid`),collections_searched:u.length,timings_ms:{dense:4.1,sparse:2.3,fuse:.4,total:7.2},candidates:{dense:9,sparse:6},hits:g(e,Number(_.top_k??5)).map(({c:e,score:t},n)=>{let r=p(e.doc);return{chunk_id:e.id,document_id:r.id,collection_id:r.collection_id,title:r.title,filename:r.filename,version:1,is_current:!0,page_start:e.page,page_end:e.page,section:e.section,text:e.text,parent_text:null,kind:`text`,score:t,scores:{rrf:t},ranks:{dense:n+1,sparse:n+1}}})})}if(O&&s===`/graph/entities`){let e=(m.get(`q`)??``).toLowerCase();return I(C.filter(t=>t.name.toLowerCase().includes(e)))}if(O&&(y=v(/^\/graph\/entities\/([^/]+)$/))){let e=C.find(e=>e.id===y[1]);if(!e)return L();let t=w.filter(([t,,n])=>t===e.id||n===e.id);return I({...e,mentions:t.map(([,,,e])=>{let t=E(e);return{chunk_id:e,document_id:t.doc,page:t.page,section:t.section,title:p(t.doc).title}}),edges:t.map(([e,t,n,r])=>{let i=E(r);return{source:T(e).name,predicate:t,target:T(n).name,confidence:.9,document_id:i.doc,title:p(i.doc).title,page:i.page,evidence:i.text}})})}if(z&&s===`/graph/query`)return I(D(String(_.query??``),Number(_.depth??2)));if(z&&s===`/chat`){let e=S(String(_.message??``),_.conversation_id);return _.stream?B(e):I(e)}if(O&&s===`/agents/runs`)return I(b.map(e=>({run_id:e.run_id,status:e.status,query:e.query,conversation_id:e.conversation_id,created_at:e.created_at})));if(O&&(y=v(/^\/agents\/runs\/([^/]+)$/))){let e=b.find(e=>e.run_id===y[1]);return e?I(e):L()}if(v(/^\/agents\/runs\/[^/]+\/resume$/))return R();if(O&&s===`/conversations`)return I(x.map(({id:e,title:t,updated_at:n})=>({id:e,title:t,updated_at:n})));if(O&&(y=v(/^\/conversations\/([^/]+)\/messages$/)))return I(x.find(e=>e.id===y[1])?.messages??[]);if(a===`DELETE`&&(y=v(/^\/conversations\/([^/]+)$/))){let e=x.findIndex(e=>e.id===y[1]);return e>=0&&x.splice(e,1),new F(204)}if(z&&s===`/feedback`)return I({run_id:_.run_id,rating:_.rating,comment:_.comment??``});if(O&&(y=v(/^\/feedback\/([^/]+)$/)))return I({run_id:y[1],rating:null,comment:``});if(O&&s===`/memory`)return I(A.filter(e=>!m.get(`kind`)||e.kind===m.get(`kind`)));if(a===`PUT`&&(y=v(/^\/memory\/preferences\/(.+)$/))){let e=decodeURIComponent(y[1]),t=A.find(t=>t.key===e);return t?(t.value=_.value,t.updated_at=r()):A.push({id:o(`mem`),kind:`preference`,scope_id:l.id,key:e,value:_.value,expires_at:null,updated_at:r()}),I({key:e,value:_.value})}if(a===`DELETE`&&(y=v(/^\/memory\/items\/([^/]+)$/))){let e=A.findIndex(e=>e.id===y[1]);return e>=0&&A.splice(e,1),new F(204)}if(a===`DELETE`&&s===`/memory`){let e=A.length;return A.length=0,I({deleted_items:e,deleted_conversations:0})}if(O&&s===`/memory/documents/recent`)return I(d.slice(0,3).map((e,t)=>({document_id:e.id,title:e.title,filename:e.filename,action:`viewed`,count:3-t,last_at:i(30*(t+1))})));if(O&&s===`/memory/research-contexts`)return I(j.map(e=>({id:e.id,name:e.name,goal:e.goal,pinned_documents:e.pinned.length})));if(z&&s===`/memory/research-contexts`){let e={id:o(`ctx`),name:String(_.name),goal:String(_.goal??``),pinned:[],findings:[]};return j.push(e),I({id:e.id,name:e.name,goal:e.goal})}if(y=v(/^\/memory\/research-contexts\/([^/]+)(\/findings|\/pin)?$/)){let e=j.find(e=>e.id===y[1]);if(!e)return L();if(O)return I({id:e.id,name:e.name,goal:e.goal,pinned_documents:e.pinned,findings:e.findings});if(a===`DELETE`)return j.splice(j.indexOf(e),1),new F(204);if(y[2]===`/pin`)return e.pinned.push(String(_.document_id)),new F(204);let t=E(String(_.chunk_id));return t&&e.findings.push({id:o(`f`),hidden:!1,title:p(t.doc).title,quote:t.text,note:String(_.note??``),page_start:t.page,document_id:t.doc,chunk_id:t.id}),I({})}if(O&&s===`/reports`)return I(k.map(({id:e,title:t,topic:n,status:r,created_at:i})=>({id:e,title:t,topic:n,status:r,created_at:i})));if(O&&(y=v(/^\/reports\/([^/]+)$/))){let e=k.find(e=>e.id===y[1]);return e?I(e):L()}return v(/^\/reports/)?R():O&&s===`/admin/overview`?I({counts:{users:c.length,collections:u.length,chunks:f.length,conversations:x.length},documents:{ready:d.length},ingestion_jobs:{succeeded:d.length+1},agent_runs:{completed:b.length},reports:{completed:k.length},graph:{entities:C.length,relations:w.length,mentions:20},feedback:{up:3,down:1},runtime:{env:`demo`,llm:`mock-llm (in browser)`,embedder:`hashing-v1:128`,reranker:`lexical`,graph_extractor:`rule`,human_review_mode:`never`,max_retrieval_loops:2}}):O&&s===`/admin/users`?I(c):v(/^\/admin\/users\//)?R():O&&s===`/admin/audit`?I(M):O&&s===`/admin/jobs`?I(d.map(e=>({id:`job-${e.id}`,document_id:e.id,status:`succeeded`,stage:`done`,attempts:1,max_attempts:3,error:null,title:e.title,updated_at:e.created_at}))):z&&s===`/agentic/runs`?I(P(String(_.goal??``))):O&&s===`/connectors`?I(N):O&&v(/^\/connectors\/[^/]+\/items$/)?I([{external_id:`drive:1`,name:`alpha.pdf`,status:`synced`,detail:null,document_id:`doc-alpha`},{external_id:`drive:2`,name:`beta.pdf`,status:`synced`,detail:null,document_id:`doc-beta`},{external_id:`drive:9`,name:`budget.xlsx`,status:`skipped`,detail:`ACL: not shared with this organization`,document_id:null}]):z&&v(/^\/connectors\/[^/]+\/sync/)?I({status:`queued`}):O&&s===`/evaluation/results`?I(JSON.parse(n)):O&&s===`/health/ready`?I({status:`ok`}):L()}function B(e){let t=new TextEncoder,n=(e,n)=>t.encode(`event: ${e}\ndata: ${JSON.stringify(n)}\n\n`),r=e=>new Promise(t=>setTimeout(t,e)),i=new ReadableStream({async start(t){t.enqueue(n(`run`,{run_id:e.run_id,conversation_id:e.conversation_id}));for(let i of e.trace)await r(180),t.enqueue(n(`agent`,{node:i.node,agent:i.agent,ms:i.ms,detail:{}})),i.node===`fuse_rerank`&&t.enqueue(n(`evidence`,{count:e.evidence.length,documents:new Set(e.evidence.map(e=>e.document_id)).size}));for(let i of e.answer.split(/(?<= )/))await r(25),t.enqueue(n(`delta`,{text:i}));t.enqueue(n(`done`,{result:e})),t.close()}});return new Response(i,{status:200,headers:{"content-type":`text/event-stream`}})}var V=async(e,t)=>{let n=new URL(typeof e==`string`?e:e instanceof URL?e.href:e.url,location.origin),r=n.pathname.replace(/^.*?\/api(?=\/)/,``),i={};if(typeof t?.body==`string`)try{i=JSON.parse(t.body)}catch{}await new Promise(e=>setTimeout(e,120));let a=z((t?.method??`GET`).toUpperCase(),r,n.searchParams,i);return a instanceof Response?a:a.status===204?new Response(null,{status:204}):new Response(JSON.stringify(a.body),{status:a.status,headers:{"content-type":`application/json`}})};export{V as demoFetch};
//# sourceMappingURL=mockBackend-VCpLrJ1N.js.map